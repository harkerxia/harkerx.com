# Instructions

[简体中文](./Instructions.zh-CN.md)

This Astro Solitude–based template combines static publishing with Chinese and English articles, localized search and RSS, responsive reading layouts, and optional comments, views, and likes. See the upstream project and its attribution files. [Astro Solitude](https://github.com/everfu/astro-solitude) · [License](https://github.com/everfu/astro-solitude/blob/main/LICENSE) · [Notice](https://github.com/everfu/astro-solitude/blob/main/NOTICE)

- [Start a site](#start-a-site)
- [Publish bilingual content](#publish-bilingual-content)
- [Configure standalone pages](#configure-standalone-pages)
- [Configure features](#configure-features)
- [Connect comments and interactions](#connect-comments-and-interactions)
- [Maintain styles and components](#maintain-styles-and-components)
- [Verify and publish](#verify-and-publish)

## Start a site

1. Use Node.js 22.19.0 or later and the pnpm version pinned in `packageManager`. Run the commands from the repository root. [Package manifest](../package.json)

   ```sh
   pnpm install --frozen-lockfile
   pnpm dev
   ```

2. Use this example as a starting point for your site configuration. Change the domain, author, title, and description before publishing. [Site configuration](../src/site.config.ts)

   ```ts
   import { defineSolitudeConfig } from "./lib/config";

   export default defineSolitudeConfig({
     site: "https://example.com/",
     base: "/",
     title: "Example Harbor",
     description: "Notes on building and learning.",
     seo: { homeTitle: "Example Harbor | Tech, Ideas & Beyond" },
     author: { name: "Example Author" },
     locale: "en",
     timeZone: "UTC",
     menus: [
       { name: "All posts", url: "/archives/" },
       { name: "Notes", url: "/notes/" },
       { name: "About", url: "/about/" },
       { name: "Links", url: "/links/" },
     ],
     theme: {
       language: { switch: true },
       display_mode: { type: "auto", switch: true },
       comment: { enable: false },
       interactions: { enable: false },
     },
   });
   ```

3. Replace the starter posts, page copy, About sections, Notes entries, and Links groups with your own material. Review the author card, footer, social links, icon, and default cover. Keep the Markdown entry for each standalone page you want to use. Put static assets in `public/` and reference them without the `public/` prefix, for example `/img/icons/favicon.png`.
4. For `https://example.com/blog/`, keep `site: "https://example.com/"` and set `base: "/blog/"`. Use app-relative paths such as `/notes/` in the configuration. The site URL helper adds the deployment prefix to those paths.

## Publish bilingual content

### Add a source article and translation

1. Create `src/content/posts/reading-notes.md`. Source articles use Chinese and require a title and date. The relative filename without `.md` or `.mdx` is the stable ID. For example, `src/content/posts/guides/reading-notes.md` has ID `guides/reading-notes`. `slug` controls the public path and defaults to the ID.

   ```md
   ---
   title: "我的阅读笔记"
   date: 2026-01-15
   description: "两条关于做笔记的发现。"
   slug: reading-notes
   categories: [Notes]
   tags: [Reading]
   draft: false
   ---

   这是一篇用于检查双语发布流程的示例文章。
   ```

2. Create `src/content/translations/reading-notes.en.md`. The translation filename is for organization. `translationOf` must match the source ID, including any subdirectory. This collection contains English translations and accepts Markdown and MDX.

   ```md
   ---
   translationOf: reading-notes
   title: "My Reading Notes"
   description: "Two observations on taking notes."
   draft: true
   ---

   This is a sample article for verifying bilingual publishing.
   ```

3. Review the translation in `pnpm dev`, then set `draft: false` when it is ready to publish. A published translation requires a nonblank title, description, and body. `lastmod` and `sourceRevision` are the other supported translation fields. Date, slug, cover, categories, tags, recommendations, and comment settings come from the source article. [Collection schemas](../src/content.config.ts)

Keep source IDs stable after publication. A title or slug change preserves the ID used for translations and requests for views and likes. Article relationships are validated even for drafts. Resolve unknown source IDs, duplicate translations, unsafe IDs, unsupported translation fields, and route collisions before publishing. Omit unused optional front matter keys such as `description` and `slug` instead of leaving a bare YAML key.

### Set article visibility and layout

| Source front matter | Default | Effect |
| --- | --- | --- |
| `draft` | `false` | `true` allows development preview and excludes the source and its translations from production. A draft translation leaves its published original available. |
| `home` | `true` | `false` removes the article from the homepage feed and carousel. A published article still appears in the archive and applicable feeds and keeps its direct URL. |
| `sticky` | `false` | `true` or a positive number pins the article in the homepage feed below the carousel. Higher values come first, then newer dates. |
| `comment`, `aside`, `toc`, `random` | All `true` | Control comments, sidebar, table of contents, and random-article eligibility for the article. About and Notes use their own Markdown opt-in for comments. |
| `not_cover`, `reprint` | Unset | `not_cover: true` removes the large article header cover. `reprint: true` switches the label to Reprint. Add attribution in the article body when needed. |
| `lastmod`, `right_menu`, `aliases`, `url` | Optional | Set the last update, per-page context menu, redirect aliases, or historical comment path. Set `right_menu: false` to opt out of the context menu. |

### Review revised translations

1. Run `pnpm build` after changing the Chinese title, description, or body. For a published translation with a missing or out-of-date review fingerprint, the build prints the current `sourceRevision` and keeps the translation published.
2. Compare the English title, description, and body against the revised original. Update the affected text and add `lastmod` when appropriate.
3. Copy the reported `sourceRevision` into the English front matter after review. Run `pnpm check` and `pnpm build` again.

`sourceRevision` is a SHA-256 fingerprint of the source title, description, and body, with normalized line endings and trimmed values. Changes to shared fields such as covers leave it intact. A translation draft can wait until its first publication review to record the fingerprint. [Review logic](../src/lib/translation-review.ts)

### Localize interface text, titles, and feeds

System interface strings live in `src/i18n/en.json` and `src/i18n/zh-CN.json`. Add Chinese translations for site-specific menus, copy, and titles to `src/i18n/site.zh-CN.json`, keyed by the exact English source text. Merge new mappings into the existing JSON object. Update a mapping when its source text changes.

```json
{
  "Example Harbor | Tech, Ideas & Beyond": "示例港湾 | 科技、思考与生活",
  "Notes on building and learning.": "记录构建与学习。"
}
```

| Output | Language and identity rules |
| --- | --- |
| `/zh/p/reading-notes/` and `/en/p/reading-notes/` | Explicit URLs keep their article language. The language controls follow an available counterpart and preserve query parameters and usable anchors. An unavailable English version leaves the reader on the Chinese article and displays a message. |
| `/p/reading-notes/` | The browser selects a published version from the saved interface preference, then the configured `locale`, with Chinese fallback when English is unavailable. The redirect preserves the query and fragment and replaces the history entry. Links to available versions also work with JavaScript disabled. |
| Archive, homepage, recommendations, random links | Show and count one version per source ID. The English interface prefers English and labels Chinese fallbacks. |
| `/search.xml` and `/en/search.xml` | Chinese search includes originals. English search uses English text where available and falls back to Chinese without duplicate entries. Search matches indexed text. |
| `/rss.xml` and `/en/rss.xml` | Chinese RSS contains published originals. English RSS contains published translations. Feed language is fixed by URL. Feeds include the description, full article content, and available cover. Taxonomy feeds continue to serve Chinese originals and keep their own titles. |
| `/sitemap.xml` and page SEO | Each published article version has its own canonical URL. Available versions are connected via `hreflang` and the Chinese original is `x-default`. The share entry points its canonical to the original, declares `noindex, follow`, and is excluded from the sitemap. |

The homepage uses `seo.homeTitle` for its document title and the site title for its H1. The feed titles also derive from `seo.homeTitle` and its site translations, with `title` as the fallback. Article document titles use `Article title | Site title`. The article header supplies the H1, and Markdown heading levels are adjusted while preserving heading anchors. Links in generated feeds, search, and SEO metadata include the configured `base` where applicable.

The comment storage path is shared by both article versions. It comes from the source `url` when provided, otherwise `/p/<source-id>/`. Keep that path stable to retain existing discussion. The share URL instead uses the public slug. If a new article URL still returns 404 after adding content, restart `pnpm dev` and check a fresh production build and preview.

## Configure standalone pages

Use a Markdown entry in `src/content/pages/` with front matter `type: about`, `type: links`, or `type: notes`. Its `title` controls the browser page title. The renderer reads the matching data from `src/data/`. Set `data: profile` in the front matter to load `src/data/profile.json` for that page.

| Page | Data to edit | How to customize |
| --- | --- | --- |
| About | `src/data/about.json` | Set the visible heading with `title` and arrange modules in `sections`. Set a section's `enabled` to `false` to hide it. A minimal replacement is `{"title":"About","sections":[]}`. |
| Links | `src/data/links.json` | Add groups in `links` with `class_name` and `link_list`. Each entry has `name`, `link`, and `descr`, plus an optional `avatar`. Use the Chinese site dictionary for group labels and descriptions. Start with `{"links":[]}` when preparing a blank site. |
| Notes | `src/data/notes.json` | Add entries to `items` in display order. Use `content` for Chinese and optional `translation` for English. A missing or blank translation displays Chinese in the English interface. Keep existing dates and media fields when translating a note. |

Add an object like this to the Notes `items` array.

```json
{
  "date": "2026-01-15",
  "content": "今天试用了新的笔记方法。",
  "translation": "I tried a new way to take notes today."
}
```

Use `theme.notes.strip` to limit how many Notes entries are displayed. Move a note earlier in `items` to display it earlier. If you change `theme.notes.page` or the Notes entry's `url` or `slug`, update its menu URL. An explicitly configured Markdown URL or slug takes priority. Keeping one `notesPath` constant in `site.config.ts` is one way to share the route across configuration fields.

## Configure features

Edit `src/site.config.ts` and override the relevant keys. Nested objects merge with the defaults. Arrays replace their default values, so include every item you want in a replacement menu, button list, or keyboard shortcut list. Defaults below apply before site-specific overrides. [Configuration definition](../src/lib/config.ts) · [Theme defaults](../src/lib/defaults.json)

### Site identity, language, and navigation

| Configuration key | Default | What to set |
| --- | --- | --- |
| `site`, `title`, `description`, `author.name` | Required | Set the absolute HTTP(S) public site address, site title, description, and author name. `author.email` is optional. |
| `base` | `"/"` | Deployment prefix with leading and trailing slashes. |
| `locale`, `timeZone`, `pagination` | `"en"`, `"UTC"`, `10` | Default interface language (`en` or `zh-CN`), time zone for date display, and positive page size for the homepage and archive. |
| `seo.homeTitle` | Falls back to `title` | Homepage SEO title and source text for the localized feed titles. |
| `menus` | `[]` | Set the desktop and mobile navigation. Items use `name` and can include `url`, `icon`, `action`, or `children`. Links to disabled pages are filtered. |
| `theme.site.name.class`, `theme.site.name.custom`, `theme.site.icon` | `"text"`, falls back to site title, `"/img/icons/favicon.png"` | Set the brand home link and site icon. Supply `custom` for an image (`img`) or font icon (`i_class`). |
| `theme.language.switch` | `true` | Disable it to hide language controls and use `locale` for the interface and share redirects. Published bilingual URLs, RSS, and `hreflang` remain available. |
| `theme.display_mode.type`, `theme.display_mode.switch` | `"auto"`, `true` | Select `auto`, `light`, or `dark`. With switching disabled, the configured mode takes effect even when a previous visitor preference is stored. |
| `theme.theme_color`, `theme.font` | See defaults | Set theme colors and the base and code fonts. The post reading size and spacing use the CSS listed below. |
| `theme.nav.group_enable`, `theme.nav.group` | `true`, `{}` | Show Connect when enabled and at least one group has links. The brand link and narrow-screen Home button continue to open the homepage. |
| `theme.nav.right.random` | `true` | Show the random-article entry in the desktop and mobile navigation. Set `random: false` on an article to exclude it from random selection. |
| `theme.nav.right.custom`, `theme.nav.right.order` | Includes theme and RSS actions | Set custom navigation actions and their order. Keep `id: "rss-feed"` for a language-aware RSS shortcut. Removing that shortcut leaves the feeds and their discovery links available. |

### Homepage, pages, and sidebar

| Configuration key | Default | What to set |
| --- | --- | --- |
| `theme.hometop.enable`, `theme.hometop.recommendList` | `true`, `[]` | Show the first-page carousel. Use recommendation `title`, `url`, `cover`, and `label` to curate it. The list recognizes language URLs, share links, and aliases. It deduplicates by source ID, skips `home: false`, and fills unused slots from eligible articles. `enable: false` on one recommendation removes its manual placement. |
| `theme.index_post_list.direction`, `theme.index_post_list.column`, `theme.index_post_list.cover` | `"column"`, `2`, `"both"` | In column mode the cover is above the text. Horizontal cards support `left`, `right`, or alternating `both`. CSS adapts the layout and columns to the viewport. |
| `theme.page.about.enable` | `true` | Disable publication of About and its aliases, menu links, and sitemap entry. |
| `theme.page.links.enable`, `theme.page.links.async_threshold` | `true`, `200` | Disable publication of Links and its aliases, menu links, sitemap entry, and random footer link. `/links.json` remains available. Above the item threshold, the client prefers embedded data and uses the JSON endpoint when embedded data is missing. |
| `theme.notes.enable`, `theme.notes.page` | `true`, `"/notes/"` | Toggle Notes publication, including aliases, menu links, and the sitemap entry, or set its default path. |
| `theme.notes.style`, `theme.notes.strip`, `theme.notes.music` | `1`, `30`, `false` | Style `1` is a waterfall layout. Style `2` is a single column with avatars and dates. `strip` caps the number of items. Music entries need `aplayer.server` and `aplayer.id`. |
| `theme.aside.home`, `theme.aside.post`, `theme.aside.page` | See defaults | Set sidebar groups for home, post, and page layouts. `noSticky` and `Sticky` are comma-separated component names. Use an empty string to clear a group. |
| `theme.aside.my_card` | See defaults | Configure the author card, avatar, greeting, and links. The name comes from `author.name`. |
| `theme.aside.toc.post`, `theme.aside.toc.page` | Both `true` | Enable the respective tables of contents when headings are present and the sidebar and TOC are allowed. The mobile toolbar TOC entry also needs `theme.rightside.enable`. |
| `theme.aside.tags.enable`, `theme.aside.tags.limit`, `theme.aside.tags.highlight_list` | `true`, `20`, `[]` | Set sidebar tag visibility, maximum count, and highlights. The mobile menu also uses the count and highlight settings. |
| `theme.aside.siteinfo.postcount`, `theme.aside.siteinfo.wordcount`, `theme.aside.siteinfo.updatetime`, `theme.aside.siteinfo.runtimeenable` | All `true` | Toggle article count, word count, last update, and site age individually. Set `theme.aside.siteinfo.runtime` to your site start date, which also supplies the footer's first year. |
| `theme.footer.randomlink` | `false` | Show a random footer link when Links is enabled and has entries. Set footer content under `theme.footer.information`, `theme.footer.group`, `theme.footer.links`, and `theme.footer.beian`. |
| `theme.errorpage.recommendList` | `true` | Show recommendations on the 404 page. Set its message and image with `theme.errorpage.text` and `theme.errorpage.img`. |

### Reading, search, and media

| Configuration key | Default | What to set |
| --- | --- | --- |
| `theme.post.default.cover` | `["/img/default-cover.svg"]` | Set the fallback cover. The first entry is used. An empty array allows coverless articles to keep their title and metadata. |
| `theme.post.covercolor.enable`, `theme.post.covercolor.mode` | `true`, `"local"` | Enable cover color extraction. Modes are `local`, `ave`, and `api`. Set `theme.post.covercolor.api` for an external API and `theme.post.covercolor.time` for the cache lifetime in milliseconds. |
| `theme.post.meta.date`, `theme.post.meta.wordcount`, `theme.post.meta.readtime`, `theme.post.meta.locate` | `true`, `true`, `true`, `false` | Toggle date, word count, reading time, and location independently. Location reads `locate` on the article or `theme.post.default.locate`. |
| `theme.post.share.enable` | `true` | Toggle the article footer copy-link action independently of likes. |
| `theme.related_post.enable`, `theme.related_post.limit`, `theme.related_post.date_type` | `true`, `3`, `"created"` | Set related-post visibility, maximum entries, and `created` or `updated` date display. |
| `theme.expire.enable` | `false` | Show an article age notice after `theme.expire.time` days since its last update. `position: "top"` puts it above the body. `text_prev` and `text_next` set the message. |
| `theme.search.enable`, `theme.search.type`, `theme.search.tags` | `true`, `"local"`, `[]` | Configure the search UI, suggestions, and provider (`local`, `algolia`, `docsearch`). Disabling search leaves the generated search files available. Algolia and DocSearch use public browser settings `appId`, `apiKey`, and `indexName`. |
| `theme.search.local.preload`, `theme.search.local.CDN` | `true`, `"/search.xml"` | Set local search preloading and the index URL. The default follows the interface language. A custom URL serves both languages. |
| `theme.highlight.enable`, `theme.highlight.copy`, `theme.highlight.line_numbers` | All `true` | Toggle Shiki and enhanced code blocks, the copy button, and line numbers. Set the themes and collapse height with `theme.highlight.themes` and `theme.highlight.max_height`. Plain code remains readable with highlighting off. |
| `theme.katex.enable`, `theme.katex.copytex` | Both `true` | Toggle formula rendering and copying support. Copy support requires KaTeX and a rendered formula on the page. |
| `theme.mermaid`, `theme.chart`, `theme.typeit` | All `true` | Allow Mermaid, Chart.js, and TypeIt. These affect the associated content components and typing effects. |
| `theme.lazyload.enable` | `true` | Toggle theme JavaScript lazy loading and customize `theme.lazyload.placeholder` and `theme.lazyload.errorimg`. Native Markdown image lazy loading is independent. |
| `theme.lightbox` | `"fancybox"` | Set the image lightbox. Use an empty string to disable. The `mediumZoom` hook requires a separately supplied script. |
| `theme.loading.fullpage`, `theme.loading.pace` | `false`, `true` | Toggle the initial loading overlay and navigation progress bar. |

### Tools, music, and other integrations

| Configuration key | Default | What to set |
| --- | --- | --- |
| `theme.console.enable`, `theme.console.card.tags`, `theme.console.card.archive` | `false`, `true`, `"month"` | Enable the console and its tag and monthly archive cards. Set the archive value to an empty string to hide that card. |
| `theme.rightside.enable`, `theme.rightside.hide.enable` | `false`, `true` | Toggle the right-side toolbar and settings group. `theme.rightside.hide.translate`, `theme.rightside.hide.mode`, and `theme.rightside.hide.aside` default to `true` and also depend on character conversion, theme switching, or the console respectively. |
| `theme.right_menu.enable`, `theme.right_menu.exclude`, `theme.right_menu.ctrlOriginalMenu` | `true`, `["music"]`, `false` | Set the custom context menu, excluded page types, and the hint for opening the browser menu with Ctrl. Add entries under `theme.right_menu.custom_list`. |
| `theme.translate.enable`, `theme.right_menu.translate` | Both `false` | Toggle Simplified and Traditional Chinese character conversion and its context-menu entry. Set `theme.translate.defaultEncoding` and `theme.translate.translateDelay` for its initial encoding and delay. The toolbar entry uses `theme.rightside.hide.translate`. |
| `theme.keyboard.enable`, `theme.keyboard.list` | `false`, `[]` | Enable keyboard shortcuts. Supply `modifier`, `key`, and one of `action` or `url` per entry. |
| `theme.capsule.enable` | `false` | Enable the persistent music capsule and its context-menu controls. Set `theme.capsule.id`, `server`, `type`, and `volume` for a working Meting service. |
| `theme.music.enable`, `theme.music.mutex` | `false`, `true` | Enable the music page and player exclusivity. The built-in `/music/` needs `theme.music.id`. The player also reads `server`, `type`, `volume`, and `order`. |
| `theme.envelope.enable`, `theme.envelope.hover`, `theme.envelope.loop` | `false`, `true`, `true` | Enable the message barrage page, hover behavior, and looping. `theme.envelope.page` defaults to `/message/`. Set `line` and `speed` for the animation. The page uses Valine for aggregated messages. |
| `theme.memorial.enable`, `theme.memorial.date` | `false`, `[]` | Apply grayscale on matching `MM-DD` dates. The build uses the site time zone. |
| `theme.pwa.enable`, `theme.pwa.manifest` | `true`, `"/manifest.json"` | Toggle manifest and app icon tags. Use a local `.json` or `.webmanifest` path and set the colors and icons in the PWA configuration. |
| `theme.verify_site`, `theme.extends.head`, `theme.extends.body` | All `[]` | Add site-verification metadata and supplemental HTML. The custom markup is rendered into the generated pages. |
| `theme.cdn`, `theme.meting_api` | See defaults | Override browser asset URLs or the music service URL. Load the affected components in preview after changing them. |

Compatibility fields deserve special attention when migrating a configuration. `hasCJKLanguage` is inherited, while `theme.language.switch` controls this template's bilingual UI. `theme.aside.position` emits `data-aside-position` with a default of `1` and requires CSS for alternate positions. `theme.right_menu.music` follows the capsule at runtime. Use the actual sidebar and console switches below to show recent comments. `theme.comment.newest_comment.enable` has no separate rendering control.

## Connect comments and interactions

### Enable comments

1. Set up your comment provider. For Twikoo, point `theme.twikoo.envId` at its HTTPS service or environment ID. Set `region` or `option` if required by your deployment.
2. Merge the settings below into `theme` in the site configuration. Give About or Notes `comment: true` in its Markdown entry if you want comments on that page. `comment: false` in article front matter hides comments and comment counts for that article.

   ```ts
   comment: { enable: true, use: "twikoo", card_count: true },
   twikoo: { envId: "https://comments.example.com" },
   post: { meta: { comment: true } },
   ```

3. Build and check both language versions. Twikoo uses their shared historical discussion path and includes replies in the count. A successful zero renders as `0`. A count that has yet to load renders as `—`. Set access rules on the comment service.

| Configuration key | Default | What to set |
| --- | --- | --- |
| `theme.comment.enable`, `theme.comment.use` | `false`, `"twikoo"` | Choose the provider or a comma-separated list. The master switch controls rendering, initialization, and related controls, including the Links comment prompt. |
| `theme.comment.lazyload` | `false` | Load the interactive comment widget when it approaches the viewport. Header and card counts have independent controls. |
| `theme.comment.card_count`, `theme.post.meta.comment` | Both `false` | Toggle Twikoo counts on article cards and in the article header. A Valine header count also needs `theme.comment.count`. |
| `theme.comment.sidebar`, `theme.console.recentComment.enable` | Both `false` | Toggle the recent-comment sidebar and console cards. Add `newest_comment` to the applicable sidebar group or enable the console. Aggregated comments require Valine. |
| `theme.recent_comments.enable`, `theme.recent_comments.page` | `false`, `"/recentcomments/"` | Set the recent-comments route, with `limit` and `cache` for list sizing and caching. Cross-page aggregation uses Valine. |
| `theme.comment.commentBarrage`, `theme.right_menu.commentBarrage` | Both `false` | Enable comment barrage and its context-menu entry. Cross-page aggregation uses Valine. |
| `theme.comment.count`, `theme.comment.pv`, `theme.post.meta.pv`, `theme.valine.visitor` | All `false` | Enable the Valine count and visitor features. The header comment count also needs its metadata switch. Visitor counts need `theme.valine.visitor` and both `pv` flags. |
| `theme.valine.style`, `theme.waline.pageview` | `true`, `false` | Apply the Valine container style or enable Waline's provider-level pageview option. |
| `theme.comment.newest_comment.limit`, `theme.comment.newest_comment.storage`, `theme.console.recentComment.storage`, `theme.comment.avatar` | `5`, `0.5`, `0.2`, `"https://weavatar.com"` | Configure Valine aggregate count, cache settings, and avatar service. |

Alternative providers use their own configuration under `theme`.

| Provider | Settings |
| --- | --- |
| `waline` | `theme.waline.serverURL`, with optional `pageview` and `option`. |
| `valine` | `theme.valine.appId`, `appKey`, and `serverURLs` for aggregation. Other settings include `avatar`, `visitor`, `style`, and `option`. |
| `artalk` | `theme.artalk.server`, `site`, and `option`. |
| `giscus` | Enable Discussions for your repository, then set `theme.giscus.repo`, `repo_id`, `category_id`, `mapping`, and `theme`. |

### Enable views and likes

`theme.interactions.enable` defaults to `false` and `theme.interactions.endpoint` defaults to an empty string. Enabling the feature requires an HTTPS Worker endpoint without credentials, a query, or a fragment. Turning it off removes the totals and like action from rebuilt pages and stops frontend requests. The Worker and D1 are deployed independently of Twikoo and the static site.

1. Publish the static site with interactions disabled. Confirm that `/post-identities.json` is available under the site's `base`. It lists published source IDs, one for each logical article.
2. Allocate a Worker and D1 database for your site. Update `workers/interactions/wrangler.jsonc` with the new Worker name, custom domain, D1 database, and rate-limit namespaces. Keep the binding names `DB`, `READ_LIMITER`, and `WRITE_LIMITER`.
3. Set `SITE_ORIGIN` to the exact HTTPS origin without a path or trailing slash. Set `SITE_BASE` to the site's `base` such as `/blog/`. For optional local read-only access, set `DEV_READ_ORIGINS` to a comma-separated list such as `http://localhost:4321,http://127.0.0.1:4321`.
4. From the repository root, run the PowerShell commands below after setting your resources in `wrangler.jsonc`. Replace `example-interactions` with the name of the new D1 database. Apply the schema, enter a random `COOKIE_SECRET` of at least 32 characters at the prompt, and deploy. For an existing Worker upgrade, keep its secret and follow the upgrade order in the Worker guide. [Worker guide](../workers/interactions/README.md) · [D1 schema](../workers/interactions/schema.sql)

   ```powershell
   npx.cmd --yes wrangler@4.160.0 login
   npx.cmd --yes wrangler@4.160.0 d1 execute example-interactions --remote --config workers/interactions/wrangler.jsonc --file workers/interactions/schema.sql
   npx.cmd --yes wrangler@4.160.0 secret put COOKIE_SECRET --config workers/interactions/wrangler.jsonc
   npx.cmd --yes wrangler@4.160.0 deploy --config workers/interactions/wrangler.jsonc
   ```

5. Check `/health` on your Worker for `ok: true` and `version: 2`. Read `/v1/posts/<published-source-id>` using your site's origin and verify the returned totals. Set `theme.interactions.endpoint` and `theme.interactions.enable: true`, then rebuild and publish the frontend.

Article cards only read the totals. Opening a published article from the production site can record one view per anonymous visitor and article per rolling 30 minutes. The two article versions share the interaction ID and totals. Allowed local origins only read published totals. Their like button displays read-only feedback and skips the write. A missing count displays `—` until a successful response, which can return `0`.

## Maintain styles and components

| Task | Source |
| --- | --- |
| Adjust prose, paragraph spacing, and reading width | Post body text uses `0.9rem`, with `0.8rem` below 768 CSS pixels. Paragraph margin and article card padding have separate rules. [Reading layout](../src/styles/layout/shell.css) |
| Adjust the desktop navigation or mobile Home button | [Navigation styles](../src/styles/layout/navigation.css) · [Header](../src/components/Header.astro) · [Mobile overlays](../src/components/Overlays.astro) |
| Adjust cards, card dates, and count placement | [Post cards](../src/styles/components/post-feed.css) · [Integration refinements](../src/styles/integrations/refinements.css) |
| Adjust the post header, tags, and footer actions | [Post styles](../src/styles/pages/post.css) |
| Adjust standalone page spacing and cards | [About](../src/styles/pages/about.css) · [Links](../src/styles/pages/links.css) · [Notes](../src/styles/pages/notes.css) |
| Add site-specific overrides | [Custom stylesheet](../src/styles/custom.css) |

Responsive boundaries use CSS pixel viewport dimensions. For each breakpoint, use `(width < Npx)` for the compact layout and `(width >= Npx)` for the wider layout; the exact breakpoint belongs to the wider layout. Keep CSS and JavaScript `matchMedia()` conditions in sync. The width breakpoints are 1300, 1200, 900, 768, 600, 480, and 360px. The console also has a height breakpoint at 800px, using `(height < 800px)` for its shorter layout. Test each breakpoint just below, exactly at, and just above it, including fractional widths.

When maintaining a feature, start with the shared implementation so that desktop and mobile views agree.

- Page availability is shared by content loading, routes, navigation, and the footer. Check custom URLs, aliases, and menu links containing fragments when changing the rule. [Page availability](../src/lib/page-availability.ts)
- The comment policy handles provider availability and per-page rules for both markup and browser controls. The client entry point loads interactions on demand and checks the current page before applying results. [Comment policy](../src/lib/comment-policy.ts) · [Client entry point](../src/scripts/main.ts)
- The base layout sends the default language configuration and adds the alternate UI configuration when switching is enabled. The route builder indexes article variants by source ID. [Base layout](../src/layouts/Base.astro) · [Route builder](../src/lib/routes.ts)
- The carousel resolves recommendations across language paths, aliases, and short links. The homepage feed applies visibility, pin priority, and date order. [Carousel](../src/components/HomeTop.astro) · [Content helpers](../src/lib/content.ts)

## Verify and publish

Run these commands from the repository root. Preview the generated `dist/` output before deploying. The Worker tests use an in-memory database and exercise the read-only and write paths with local test data.

```sh
pnpm check
node --test workers/interactions/worker.test.mjs
pnpm build
pnpm preview
```

### Acceptance checklist

Use a published bilingual article, an untranslated Chinese article, and a draft as test data. Use an isolated site configuration or intercept service calls for browser regression tests.

| Check | Expected result |
| --- | --- |
| Mobile, tablet, and desktop | At 390px, 820px, and 1440px, test the navigation, Notes, Links, About, and the post in both languages. Scroll a narrow post with comments and long URLs. The page stays within the viewport, the nav stays usable, and the Links descriptions remain readable on touch. |
| Bilingual reading and sharing | Open both direct URLs and switch languages in each direction. Test a query and a heading anchor. Verify that the share action copies a title and short link, that the short link respects the saved preference, and that untranslated entries fall back to Chinese. |
| Feature switches | Disable comments, interactions, language and theme switching, and any optional page under test. With old visitor preferences already stored, check the configured language and theme. Verify removal of controls, optional routes, aliases, and sitemap entries. Check the network panel for zero requests to disabled services. |
| Homepage selection | Add a pinned article, a `home: false` article, and two recommendations that resolve to the same source article. Verify that the carousel deduplicates, skips the hidden article, and fills eligible slots. Confirm that pinning affects only the feed below the carousel and the published hidden article remains reachable by direct URL and RSS. |
| Comments and counters | In an isolated test, open a list, like a Chinese article, and undo the like in English. Confirm synchronized counts, the shared Twikoo discussion, read-only behavior on allowed dev origins, and the `0` and `—` states. |
| SEO, search, and RSS | Check the homepage title and H1, canonical article URLs, reciprocal `hreflang`, and both feed titles and contents. Review `/sitemap.xml`, the short link's `noindex`, the English search fallback, and draft exclusion. Repeat with the actual deployment prefix. |
| Live service smoke test | After deploying services, verify provider access, Worker health, real HTTPS cookies, and D1 behavior using your own deployment. Local tests cover SQL triggers, retries, visitor isolation, allowed origins, and unknown article IDs. |

### Deploy and review Git changes

Deploy `dist/` to a static host or use the included GitHub Pages workflow. For GitHub Pages, select GitHub Actions as the publishing source and set `site` and `base` for the public address. The workflow builds on pushes to `main` or on manual dispatch. It can commit the generated recent-post blocks after a successful deployment. [Deploy workflow](../.github/workflows/deploy.yml)

`pnpm build` also updates the recent-post blocks in `README.md` and `README.zh-CN.md`. Both list the latest two logical articles. The English README prefers translations and falls back to originals. The Chinese README uses originals. Covers and links use absolute public URLs. Each README needs one pair of the markers below. Edit the surrounding prose outside that pair and review both files after building.

```html
<!-- RECENT-POSTS:START -->
<!-- RECENT-POSTS:END -->
```

```sh
git status --short
git diff --check
git diff --stat
```

| Ignored items | Purpose |
| --- | --- |
| `node_modules/`, `dist/`, `.astro/` | Local dependencies, build output, and generated framework files. |
| `.env`, `.env.*` | Environment files. `.env.example` is an exception for variable names and placeholder values. |
| `.wrangler/`, `.dev.vars`, `.dev.vars.*` | Local Worker state and variables. |
| `.DS_Store` | Finder metadata. |

Git push sends commits. Ignore rules apply to untracked files. Tracked drafts, source files, and assets remain in commits that contain them. `draft: true` controls the published site output. [Ignore rules](../.gitignore)
