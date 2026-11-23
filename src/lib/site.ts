import config from "../site.config";
import zh from "../i18n/zh-CN.json";
import tw from "../i18n/zh-TW.json";
import en from "../i18n/en.json";
import es from "../i18n/es.json";
export { config };
export const cfg = config.theme;
export const homeSeoTitle = config.seo?.homeTitle?.trim() || config.title;
export const t = (key: string) =>
  (
    ({ "zh-CN": zh, "zh-TW": tw, en, es })[config.locale] as Record<
      string,
      string
    >
  )[key] ??
  (en as Record<string, string>)[key] ??
  key;
export const url = (path = "/") =>
  /^(?:[a-z]+:|\/\/|#)/i.test(path)
    ? path
    : `${config.base}${path.replace(/^\//, "")}`;
export const absolute = (path: string) => new URL(url(path), config.site).href;
const calendarFormatters = new Map<string, Intl.DateTimeFormat>();

export function dateLabel(date: Date | string, locale: string = config.locale) {
  // A date or wall-clock time without an offset names a local calendar day.
  const localDay = typeof date === "string" &&
    /^(\d{4}-\d{2}-\d{2})(?:[ T]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)?$/.exec(date);
  const zone = localDay ? "UTC" : config.timeZone;
  const key = locale + ":" + zone;
  let formatter = calendarFormatters.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, {
      timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit",
    });
    calendarFormatters.set(key, formatter);
  }
  return formatter.format(new Date(localDay ? localDay[1] + "T00:00:00Z" : date));
}

export const calendarLabels = (date: Date | string) => ({
  en: dateLabel(date, "en"),
  "zh-CN": dateLabel(date, "zh-CN"),
});
export const isoDate = (date?: Date | string) =>
  date ? new Date(date).toISOString() : "";
// Keep Cloudflare email protection from rewriting addresses and CDN versions.
export const json = (value: unknown) =>
  JSON.stringify(value).replace(/[<@]/g, (character) =>
    character === "<" ? "\\u003c" : "\\u0040",
  );
// A plus is valid in a path segment. Keep it literal so Astro does not encode it twice.
export const termPath = (taxonomy: string, name: string) =>
  `/${taxonomy}/${encodeURIComponent(name.toLowerCase().replace(/\s+/g, "-")).replace(/%2B/gi, "+")}/`;
