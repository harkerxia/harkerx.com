import { cfg } from "./site";

const optionalPages = [
  { type: "about", path: "/about/", enabled: cfg.page.about.enable },
  { type: "links", path: "/links/", enabled: cfg.page.links.enable },
  { type: "notes", path: cfg.notes.page, enabled: cfg.notes.enable },
];

export function pageTypeEnabled(type?: string): boolean {
  return optionalPages.find((page) => page.type === type)?.enabled ?? true;
}

export const disabledPagePaths = optionalPages
  .filter((page) => !page.enabled)
  .map((page) => page.path);
