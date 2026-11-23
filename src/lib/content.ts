import type { CollectionEntry } from "astro:content";
import type { Link } from "./config";
import { cfg, config, termPath } from "./site";
import { disabledPagePaths, pageTypeEnabled } from "./page-availability";
export { readingStats, wordCount } from "./reading-stats";
import { articlePath, composeArticleVersions } from "./post-translations";
import { translationReviewMessages } from "./translation-review";
const reportedTranslationReviews = new Set<string>();
export { legacyPostPath, postIdentity, postLocale, selectArticleVersions, deriveArticleSeo } from "./post-translations";
export type SourcePost = CollectionEntry<"posts">;
export type TranslationEntry = CollectionEntry<"translations">;
export type TranslatedPost = Omit<TranslationEntry, "data"> & {
  data: SourcePost["data"] & Pick<TranslationEntry["data"], "translationOf">;
  translation: {
    originalId: string;
    locale: "en";
    sourceSlug: string;
    legacyPath: string;
  };
};
export type Post = SourcePost | TranslatedPost;
export type Page = CollectionEntry<"pages">;
export function contentPath(entry: {
  id: string;
  collection: string;
  data: { url?: string; slug?: string; type?: string };
}): string {
  const defaultPagePath = entry.collection === "pages" && entry.data.type === "notes" && entry.id === "notes"
    ? cfg.notes.page
    : `/${entry.id}/`;
  const path =
    entry.collection === "posts" || entry.collection === "translations"
      ? articlePath(entry as Post)
      : (entry.data.url ??
          (entry.data.slug === undefined ? defaultPagePath : `/${entry.data.slug}/`));
  if (
    !path.startsWith("/") ||
    path.startsWith("//") ||
    /[?#\\]/.test(path) ||
    path.split("/").includes("..")
  )
    throw new Error(`Invalid content URL: ${path}`);
  return path;
}
export function published<T extends { data: { draft?: boolean } }>(
  entries: T[],
  preview = false,
): T[] {
  return entries.filter((e) => preview || !e.data.draft);
}
export function homePosts(posts: Post[]): Post[] {
  return posts
    .filter((p) => p.data.home !== false)
    .sort(
      (a, b) =>
        Number(b.data.sticky) - Number(a.data.sticky) ||
        +b.data.date - +a.data.date ||
        a.id.localeCompare(b.id),
    );
}
export async function getPosts() {
  const { getCollection } = await import("astro:content");
  return published<SourcePost>(
    await getCollection("posts"),
    import.meta.env.DEV,
  ).sort((a, b) => +b.data.date - +a.data.date || a.id.localeCompare(b.id));
}
export async function getArticleVersions(): Promise<Post[]> {
  const { getCollection } = await import("astro:content");
  const [sources, translations] = await Promise.all([
    getCollection("posts"),
    getCollection("translations"),
  ]);
  const versions = composeArticleVersions(sources, translations, {
    preview: import.meta.env.DEV,
  });
  for (const message of translationReviewMessages(sources, translations)) {
    if (reportedTranslationReviews.has(message)) continue;
    reportedTranslationReviews.add(message);
    console.warn(message);
  }
  return versions;
}
async function getPublishedPages() {
  const { getCollection } = await import("astro:content");
  return published<Page>(await getCollection("pages"), import.meta.env.DEV);
}

export async function getPages() {
  return (await getPublishedPages()).filter((page) =>
    pageTypeEnabled(page.data.type),
  );
}

export async function getNavigationMenus(): Promise<Link[]> {
  if (disabledPagePaths.length === 0) return config.menus;
  const disabled = new Set(disabledPagePaths.map(normalizedRoutePath));
  const enabled = new Set<string>();
  for (const page of await getPublishedPages()) {
    const paths = pageTypeEnabled(page.data.type) ? enabled : disabled;
    for (const path of [contentPath(page), ...page.data.aliases]) {
      paths.add(normalizedRoutePath(path));
    }
  }
  const filter = (links: Link[]): Link[] => links.flatMap((link) => {
    const path = link.url?.split(/[?#]/, 1)[0];
    if (path && !/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(path)) {
      const key = normalizedRoutePath("/" + path.replace(/^\//, ""));
      if (disabled.has(key) && !enabled.has(key)) return [];
    }
    if (!link.children) return [link];
    const children = filter(link.children);
    return children.length ? [{ ...link, children }] : [];
  });
  return filter(config.menus);
}
export function paginate<T>(items: T[], size: number) {
  if (size < 1 || !Number.isInteger(size)) throw new Error("Invalid page size");
  return Array.from(
    { length: Math.max(1, Math.ceil(items.length / size)) },
    (_, i) => items.slice(i * size, (i + 1) * size),
  );
}
export function taxonomy(
  posts: Post[],
  kind: "tags" | "categories" | "series",
) {
  const groups = new Map<string, Post[]>();
  for (const p of posts)
    for (const name of new Set<string>(p.data[kind]))
      groups.set(name, [...(groups.get(name) ?? []), p]);
  return [...groups]
    .map(([name, posts]) => ({ name, posts, path: termPath(kind, name) }))
    .sort(
      (a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name),
    );
}
export function normalizedRoutePath(path: string): string {
  return decodeURI(path)
    .replace(/\/$/, "")
    .replace(/\/index\.html$/, "")
    .normalize("NFC");
}
export function assertUniquePaths(paths: string[]) {
  const used = new Set<string>();
  for (const path of paths) {
    const key = normalizedRoutePath(path);
    if (used.has(key)) throw new Error(`Duplicate route: ${path}`);
    used.add(key);
  }
}
export const plainText = (text: string) =>
  text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/!?(\[([^\]]*)\])\([^)]*\)/g, "$2")
    .replace(/[#*_`{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
