import { getArticleLanguage } from "../core/article";
import { Solitude } from "../core/api";
import { lifecycle } from "../core/lifecycle";
import type { CommentProvider } from "../types";
import { commentText, setStatus } from "./shared";

// Twikoo injects its CSS once when its script executes. Keep those styles
// across ClientRouter head swaps, since the cached script will not run again.
const twikooStyles = new Set<HTMLStyleElement>();
document.addEventListener("astro:before-swap", () => {
  document.head
    .querySelectorAll<HTMLStyleElement>("style[data-twikoo]")
    .forEach((style) => twikooStyles.add(style));
});
document.addEventListener("astro:after-swap", () => {
  for (const style of twikooStyles) {
    if (!style.isConnected) document.head.append(style);
  }
});

let countRequest = 0;
export async function renderTwikooCounts() {
  const countsToRender = Array.from(document.querySelectorAll<HTMLElement>("[data-twikoo-count]"));
  if (!countsToRender.length) return;
  const request = ++countRequest;
  const signal = lifecycle.signal;
  const { envId, region, option } = Solitude.config.twikoo;
  const entries = countsToRender.map((node) => ({
    node,
    path: new URL(node.dataset.twikooCount!, location.origin).pathname,
  }));
  const urls = [...new Set(entries.map(({ path }) => path))];
  try {
    await Solitude.loadScript(Solitude.config.cdn.twikoo);
    if (signal.aborted) return;
    const counts = await window.twikoo!.getCommentsCount({ envId, region, ...option, urls, includeReply: true });
    if (signal.aborted || request !== countRequest || !Array.isArray(counts)) return;
    const byPath = new Map(counts.map(({ url, count }) => [url, count]));
    for (const { node, path } of entries) {
      const count = byPath.get(path);
      if (node.isConnected && count !== undefined && Number.isSafeInteger(count) && count >= 0)
        node.textContent = String(count);
    }
  } catch (error) {
    if (!signal.aborted) console.warn("Unable to load Twikoo comment counts:", error);
  }
}

export const initializeOtherProviders = async (enabled: CommentProvider[]) => {
  const cdn = Solitude.config.cdn || {};
  const signal = lifecycle.signal;
  for (const provider of enabled.filter((p) => p !== "valine")) {
    const selector = {
      twikoo: "#twikoo-container",
      waline: "#waline-wrap",
      artalk: "#artalk-wrap",
      giscus: ".giscus-comment",
    }[provider as "twikoo" | "waline" | "artalk" | "giscus"];
    const mount = document.querySelector<HTMLElement>(selector);
    if (!mount || mount.dataset.initialized === "true") continue;
    if (
      Solitude.config.comment.lazyload &&
      mount.dataset.lazyReady !== "true" &&
      "IntersectionObserver" in window
    ) {
      if (mount.dataset.observing === "true") continue;
      mount.dataset.observing = "true";
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            observer.disconnect();
            mount.dataset.lazyReady = "true";
            void initializeOtherProviders([provider]);
          }
        },
        { rootMargin: "200px" },
      );
      observer.observe(mount);
      Solitude.onPageCleanup(() => observer.disconnect());
      continue;
    }
    mount.dataset.initialized = "true";
    try {
      const config = Solitude.config[provider] || {};
      if (provider === "giscus") {
        const config = Solitude.config.giscus;
        const script = document.createElement("script");
        script.src = "https://giscus.app/client.js";
        script.async = true;
        script.crossOrigin = "anonymous";
        const attributes = {
          repo: config.repo,
          "repo-id": config.repo_id,
          "category-id": config.category_id,
          mapping: config.mapping || "pathname",
          theme:
            document.documentElement.dataset.theme === "dark"
              ? config.theme.dark
              : config.theme.light,
          lang: document.documentElement.lang,
          "reactions-enabled": "1",
          "emit-metadata": "0",
          "input-position": "top",
          ...config.option,
        };
        for (const [name, value] of Object.entries(attributes))
          script.setAttribute(`data-${name}`, String(value));
        mount.append(script);
        Solitude.onPageCleanup(() => mount.replaceChildren());
        continue;
      }
      if (provider === "waline" && cdn.waline_css)
        await Solitude.loadStyle(cdn.waline_css);
      if (provider === "artalk" && cdn.artalk_css)
        await Solitude.loadStyle(cdn.artalk_css);
      await Solitude.loadScript(cdn[provider]);
      if (signal.aborted || !mount.isConnected) continue;
      const options: Record<string, unknown> = {
        ...config,
        ...config.option,
        el: selector,
        path: getArticleLanguage()?.legacyPath ?? location.pathname,
      };
      delete options.option;
      let instance: { destroy?(): void } | undefined;
      if (provider === "twikoo") {
        let listLoaded = false;
        await window.twikoo!.init({
          ...options,
          el: mount,
          onCommentLoaded() {
            if (signal.aborted || !mount.isConnected) return;
            // The initial count already runs on page load. Refresh it after subsequent list updates.
            if (listLoaded) void renderTwikooCounts();
            listLoaded = true;
            if (typeof options.onCommentLoaded === "function") options.onCommentLoaded();
          },
        });
        // Twikoo 2.0.17 has no public disposer; clean up its mounted Vue app.
        const host = mount as HTMLElement & {
          __vue_app__?: { unmount?(): void };
        };
        const app = host.__vue_app__;
        // Override only Twikoo's built-in empty labels, keeping search-empty messages intact.
        const syncEmptyText = () => {
          mount.querySelectorAll<HTMLElement>(".tk-comments-no > span").forEach((node) => {
            if (node.textContent === "No comment" || node.textContent === "没有评论") {
              const text = commentText("empty", "No comments yet");
              if (node.textContent !== text) node.textContent = text;
            }
          });
        };
        const emptyObserver = new MutationObserver(syncEmptyText);
        emptyObserver.observe(mount, { childList: true, subtree: true, characterData: true });
        syncEmptyText();
        instance = {
          destroy: () => {
            emptyObserver.disconnect();
            if (host.__vue_app__ === app) app?.unmount?.();
          },
        };
      }
      if (provider === "waline") instance = window.Waline!.init(options);
      if (provider === "artalk")
        instance = window.Artalk!.init({
          ...options,
          pageKey: getArticleLanguage()?.legacyPath ?? location.pathname,
          pageTitle: document.title,
        });
      if (signal.aborted) instance?.destroy?.();
      else Solitude.onPageCleanup(() => instance?.destroy?.());
    } catch (error) {
      if (signal.aborted || !mount.isConnected) continue;
      console.warn(`Unable to initialize ${provider} comments:`, error);
      mount.dataset.initialized = "false";
      setStatus(
        mount,
        commentText("error", "Unable to load comments"),
        "error",
      );
    }
  }
};
