import { cfg, config, url } from "./site";
import {
  normalizeUiLocale,
  siteText,
  uiText,
  type UiLocale,
} from "./ui-language";
import { contentPath, legacyPostPath, postIdentity, postLocale, selectArticleVersions, type Post, type Page } from "./content";
import linksData from "../data/links.json";
import type { LinksData } from "./page-types";
import { pageData } from "./data";
import { pageCommentsEnabled } from "./comment-policy";
const links: LinksData = linksData;
export function runtimeConfig(
  posts: Post[],
  pages: Page[],
  page: { right_menu?: boolean; type?: string; data?: string },
  locale: UiLocale = normalizeUiLocale(config.locale),
  versions: Post[] = posts,
) {
  const t = (key: string) => uiText(key, locale);
  const localizedPosts = selectArticleVersions(versions, locale);
  const inlineLinks =
    page.type === "links" ? pageData(page.data, "links") : undefined;
  const activeLinks = inlineLinks ?? links;
  const total = activeLinks.links.reduce((n, g) => n + g.link_list.length, 0);
  const globalTotal = links.links.reduce((n, g) => n + g.link_list.length, 0);
  const asyncLinks =
    page.type === "links" && total > cfg.page.links.async_threshold;
  const randomLinks = cfg.page.links.enable && cfg.footer.randomlink;
  const valineEnabled = cfg.comment.use.split(",").includes("valine");
  const valineArticleLinks: Record<string, Partial<Record<UiLocale, string>>> = {};
  if (valineEnabled) {
    const sources = new Map(posts.map((post) => [postIdentity(post), post]));
    for (const version of versions) {
      const source = sources.get(postIdentity(version));
      if (!source) continue;
      const path = url(legacyPostPath(source));
      (valineArticleLinks[path] ??= {})[postLocale(version)] = url(contentPath(version));
    }
  }
  const right =
    cfg.right_menu.enable &&
    page.right_menu !== false &&
    !cfg.right_menu.exclude.includes(page.type || "");
  const labels = <K extends string>(
    keys: Record<K, string>,
  ): Record<K, string> =>
    Object.fromEntries(
      Object.entries<string>(keys).map(([k, v]) => [k, t(v)]),
    ) as Record<K, string>;
  return {
    ...cfg,
    twikoo: { ...cfg.twikoo, option: { ...cfg.twikoo.option, lang: locale } },
    waline: { ...cfg.waline, option: { ...cfg.waline.option, lang: locale } },
    artalk: { ...cfg.artalk, option: { ...cfg.artalk.option, locale } },
    giscus: {
      ...cfg.giscus,
      option: { ...cfg.giscus.option, lang: locale } as Record<string, unknown>,
    },
    valine: {
      ...cfg.valine,
      option: {
        ...cfg.valine.option,
        lang: locale === "zh-CN" ? "zh-CN" : "en",
      },
    },
    root: config.base,
    article_paths: Object.fromEntries(posts.flatMap((post) => {
      const legacy = new URL(url(legacyPostPath(post)), config.site).pathname;
      return [contentPath(post), contentPath(post).replace(/^\/zh\//, "/en/"), legacyPostPath(post)]
        .map((path) => [new URL(url(path), config.site).pathname.replace(/\/+$/, "") || "/", legacy]);
    })),
    runtime: cfg.aside.siteinfo.runtimeenable
      ? cfg.aside.siteinfo.runtime
      : (false as const),
    localsearch: {
      preload: cfg.search.local.preload,
      path: url(cfg.search.local.CDN && cfg.search.local.CDN !== "/search.xml"
        ? cfg.search.local.CDN
        : locale === "en" ? "/en/search.xml" : "/search.xml"),
    },
    algolia: cfg.search.algolia,
    random_posts: localizedPosts
      .filter((p) => p.data.random)
      .map((p) => url(contentPath(p))),
    randomlink: randomLinks,
    lazyload: { ...cfg.lazyload, error: url(cfg.lazyload.errorimg) },
    friend_links: {
      data: inlineLinks,
      async: asyncLinks,
      path: url("/links.json"),
      total,
      placeholder: cfg.lazyload.placeholder,
      default_avatar: url("/img/icons/favicon.png"),
      more_url: url("/links/"),
      ...labels({
        loading: "linksLoading",
        error: "linksError",
        retry: "retry",
        more: "more",
        default_sort: "defaultSort",
        random_sort: "randomSort",
        sort_label: "sortLinks",
        scroll_left: "scrollLeft",
        scroll_right: "scrollRight",
      }),
    },
    feature_modules: {
      search: (cfg.search.enable
        ? cfg.search.type
        : false) as import("../scripts/types").SearchProvider,
      friend_links: asyncLinks || (randomLinks && globalTotal > 0),
      keyboard: cfg.keyboard.enable,
      music: cfg.capsule.enable || cfg.music.enable,
      right_menu: right,
      translate: cfg.translate.enable,
      covercolor: (cfg.post.covercolor.enable
        ? cfg.post.covercolor.mode
        : false) as import("../scripts/types").CoverColorProvider,
    },
    lang: {
      ui: labels({
        recommendations: "recommendations",
        recommendationItem: "recommendationItem",
        postUnit: "postUnit",
        careerStages: "careerStages",
        favoriteHeroes: "favoriteHeroes",
        externalLink: "externalLink",
        internalLink: "internalLink",
        untitled: "untitled",
        cardRating: "cardRating",
        cardDetails: "cardDetails",
        repoLoading: "repoLoading",
        loading: "loading",
        repoEmpty: "repoEmpty",
        repoUpdated: "repoUpdated",
        repoError: "repoError",
        loadFailed: "loadFailed",
        contentTabs: "contentTabs",
        tabLabel: "tabLabel",
        musicPrevious: "musicPrevious",
        musicPlay: "musicPlay",
        musicPause: "musicPause",
        musicNext: "musicNext",
        musicMute: "musicMute",
        musicOrder: "musicOrder",
        musicLoop: "musicLoop",
        musicPlaylist: "musicPlaylist",
        musicLyrics: "musicLyrics",
        musicPlayTitle: "musicPlayTitle",
        musicPlayIndex: "musicPlayIndex",
        musicHall: "musicHall",
        unknownArtist: "unknownArtist",
        docsearchUnavailable: "docsearchUnavailable",
      }),
      theme: labels({ dark: "themeDark", light: "themeLight" }),
      copy: labels({ success: "copySuccess", error: "copyError" }),
      code: labels({
        copy: "codeCopy",
        copied: "codeCopied",
        expand: "codeExpand",
      }),
      ...labels({
        backtop: "backTop",
        day: "dayUnit",
        f12: "developerMode",
        totalk: "commentHint",
      }),
      time: labels({
        day: "timeDay",
        hour: "timeHour",
        just: "timeJust",
        min: "timeMinute",
        month: "timeMonth",
      }),
      search: labels({
        empty: "searchEmpty",
        hit: "searchHit",
        placeholder: "searchPlaceholder",
        count: "searchCount",
        loading: "searchLoading",
        error: "searchError",
        retry: "retry",
        previous: "previousPage",
        next: "nextPage",
      }),
      comments: labels({
        loading: "commentsLoading",
        empty: "commentsEmpty",
        error: "commentsError",
        image: "commentImage",
        link: "commentLink",
        code: "commentCode",
        emoji: "commentEmoji",
        anonymous: "commentAnonymous",
        participants: "commentParticipants",
        moreParticipants: "commentMoreParticipants",
      }),
      barrage: { title: t("comments") },
    },
    aside: {
      ...cfg.aside,
      state: Object.fromEntries(
        Object.entries(cfg.aside.my_card.state).map(([key, value]) => [
          key,
          siteText(value, locale),
        ]),
      ) as typeof cfg.aside.my_card.state,
      witty_words: cfg.aside.my_card.witty_words.map((word) =>
        siteText(word, locale),
      ),
      witty_comment: { prefix: t("hello"), back: t("welcomeBack") },
    },
    covercolor: cfg.post.covercolor,
    comment_runtime: {
      article_links: valineArticleLinks,
      routes: valineEnabled ? Object.fromEntries(
        [...posts, ...pages]
          .filter((p) =>
            pageCommentsEnabled(
              p.collection === "posts" ? "post" : (p.data.type ?? "page"),
              p.data.comment,
            ),
          )
          .map((p) => [url(p.collection === "posts" ? legacyPostPath(p) : contentPath(p)), p.data.title]),
      ) : {},
      default_avatar: url("/img/icons/favicon.png"),
      barrage_script: url("/js/third_party/barrage.min.js"),
    },
    right_menu: right
      ? {
          ...cfg.right_menu,
          ctrlOriginalMenu: cfg.right_menu.ctrlOriginalMenu
            ? t("rightMenuCtrlOriginal")
            : (false as const),
          img_error: t("rightMenuImageError"),
          img_copy_error: t("rightMenuImageCopyError"),
          mode: labels({ dark: "rightMenuDark", light: "rightMenuLight" }),
          aside: labels({
            show: "rightMenuAsideShow",
            hide: "rightMenuAsideHide",
          }),
          barrage: labels({
            open: "rightMenuBarrageOpen",
            close: "rightMenuBarrageClose",
          }),
          music: cfg.capsule.enable
            ? labels({
                start: "rightMenuMusicStart",
                stop: "rightMenuMusicStop",
                back: "rightMenuMusicBack",
                forward: "rightMenuMusicForward",
                copyMusicName: "rightMenuMusicCopy",
              })
            : (false as const),
        }
      : (false as const),
    translate: cfg.translate.enable ? cfg.translate : (false as const),
  };
}

// Share article identities while switching localized labels, search and navigation targets.
export function runtimeLanguagePatch(
  runtime: ReturnType<typeof runtimeConfig>,
) {
  const {
    lang,
    aside,
    right_menu,
    friend_links,
    twikoo,
    waline,
    artalk,
    giscus,
    valine,
    localsearch,
    random_posts,
  } = runtime;
  const { state, witty_words, witty_comment } = aside;
  const { data: _data, ...friendLabels } = friend_links;
  return {
    lang,
    aside: { state, witty_words, witty_comment },
    right_menu,
    friend_links: friendLabels,
    twikoo: { option: twikoo.option },
    waline: { option: waline.option },
    artalk: { option: artalk.option },
    giscus: { option: giscus.option },
    valine: { option: valine.option },
    localsearch,
    random_posts,
  };
}
