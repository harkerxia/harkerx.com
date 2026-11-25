# 中文指南

[English](./Instructions.md)

本模板基于 Astro Solitude，提供静态发布、中英文文章、本地化搜索与 RSS、响应式阅读布局，以及可选的评论、浏览量和点赞功能。上游项目、许可证和署名见以下文件。[Astro Solitude](https://github.com/everfu/astro-solitude) · [许可证](https://github.com/everfu/astro-solitude/blob/main/LICENSE) · [署名说明](https://github.com/everfu/astro-solitude/blob/main/NOTICE)

- [搭建站点](#搭建站点)
- [发布双语内容](#发布双语内容)
- [配置独立页面](#配置独立页面)
- [配置功能](#配置功能)
- [接入评论与互动](#接入评论与互动)
- [维护样式与组件](#维护样式与组件)
- [验收与发布](#验收与发布)

## 搭建站点

1. 使用 Node.js 22.19.0 或更新版本，以及 `packageManager` 指定的 pnpm 版本。在仓库根目录执行以下命令。[项目清单](../package.json)

   ```sh
   pnpm install --frozen-lockfile
   pnpm dev
   ```

2. 以这份示例为起点，在发布前填入自己的域名、作者、站名和描述。[站点配置](../src/site.config.ts)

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

3. 替换示例文章、页面文案、关于页模块、随想条目和友链分组，并检查作者卡片、页脚、社交链接、图标和默认封面。保留需要使用的独立页面所对应的 Markdown 文件。静态资源放在 `public/`，例如用 `/img/icons/favicon.png` 引用站点图标。
4. 部署到 `https://example.com/blog/` 时，保留 `site: "https://example.com/"`，并设置 `base: "/blog/"`。配置中的站内路径继续写成 `/notes/` 这样的形式，站点的 URL 工具会为其添加部署前缀。

## 发布双语内容

### 添加原文与译文

1. 创建 `src/content/posts/reading-notes.md`。原文用中文撰写，至少填写标题和日期。去掉 `.md` 或 `.mdx` 后的相对文件名就是文章的稳定 ID。例如，`src/content/posts/guides/reading-notes.md` 的 ID 是 `guides/reading-notes`。`slug` 决定公开路径，默认使用该 ID。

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

2. 创建 `src/content/translations/reading-notes.en.md`。翻译文件可以自行命名，`translationOf` 必须填写原文 ID，包含原文所在的子目录。这个内容集合存放英文译文，支持 Markdown 和 MDX。

   ```md
   ---
   translationOf: reading-notes
   title: "My Reading Notes"
   description: "Two observations on taking notes."
   draft: true
   ---

   This is a sample article for verifying bilingual publishing.
   ```

3. 在 `pnpm dev` 中校对译文，准备发布后设置 `draft: false`。发布的译文必须有非空标题、摘要和正文，还可以填写 `lastmod` 和 `sourceRevision`。日期、slug、封面、分类、标签、推荐和评论设置继承自原文。[内容集合校验](../src/content.config.ts)

文章发布后应保持原文 ID 稳定。修改标题或 slug 时，译文关联及浏览和点赞请求仍使用同一 ID。草稿也会校验文章关联。发布前修复未知原文 ID、重复译文、非法 ID、译文中的不支持字段和路由冲突。用不到的可选 front matter 字段可以省略，例如 `description` 和 `slug`。单独写一个没有值的 YAML 键会得到空值。

### 设置文章可见性与布局

| 原文字段 | 默认值 | 作用 |
| --- | --- | --- |
| `draft` | `false` | 设为 `true` 可在开发环境预览，生产构建排除这篇文章及其译文。仅将译文标为草稿时，已发布的原文仍可访问。 |
| `home` | `true` | 设为 `false` 后，从首页列表和轮播中移除文章。已发布文章仍出现在归档和适用的订阅源中，直链也可访问。 |
| `sticky` | `false` | 设为 `true` 或正数，将文章置顶到轮播下方的首页列表。数值越大越靠前，同一优先级按日期从新到旧排序。 |
| `comment`、`aside`、`toc`、`random` | 均为 `true` | 分别控制评论、侧栏、目录和随机文章资格。关于页和随想页的评论需要在各自的 Markdown 中开启。 |
| `not_cover`、`reprint` | 未设置 | `not_cover: true` 隐藏文章页头的大封面。`reprint: true` 显示「转载」标识。需要时在正文标注来源。 |
| `lastmod`、`right_menu`、`aliases`、`url` | 可选 | 分别设置最后更新时间、单页右键菜单、跳转别名和历史评论路径。`right_menu: false` 关闭当前页的自定义右键菜单。 |

### 校对更新后的译文

1. 修改中文标题、摘要或正文后运行 `pnpm build`。已发布的译文缺少校对指纹，或指纹与现有原文不符时，构建会提示新的 `sourceRevision`。原有译文继续发布。
2. 对照更新后的原文，校对英文标题、摘要和正文。修改受影响的内容，并按需要填写 `lastmod`。
3. 校对完成后，把提示中的 `sourceRevision` 写入英文 front matter。再次运行 `pnpm check` 和 `pnpm build`。

`sourceRevision` 是原文标题、摘要和正文的 SHA-256 指纹。计算前会统一换行符，并去掉各字段首尾的空白。封面等共享设置的变化不会影响指纹。译文草稿可以在首次发布校对时记录指纹。[校对逻辑](../src/lib/translation-review.ts)

### 翻译界面文案与订阅源标题

系统界面文案位于 `src/i18n/en.json` 和 `src/i18n/zh-CN.json`。站点专用的菜单、简介和标题在 `src/i18n/site.zh-CN.json` 中翻译，键名与英文原文完全一致。将新词条合并进现有 JSON 对象，修改英文原文时同步更新对应的键。

```json
{
  "Example Harbor | Tech, Ideas & Beyond": "示例港湾 | 科技、思考与生活",
  "Notes on building and learning.": "记录构建与学习。"
}
```

| 入口或功能 | 语言与文章身份规则 |
| --- | --- |
| `/zh/p/reading-notes/` 和 `/en/p/reading-notes/` | 直链保留对应的正文语言。语言切换会打开已发布的另一版本，保留查询参数和可用的锚点。英文版本缺失时，保留中文正文并显示提示。 |
| `/p/reading-notes/` | 浏览器先按访客保存的界面语言选择已发布版本，找不到偏好时使用配置的 `locale`，缺英文版本时回退到中文。跳转保留查询参数和片段，并替换当前浏览历史记录。关闭 JavaScript 时，页面仍提供已发布版本的链接。 |
| 归档、首页、推荐和随机文章 | 每个原文 ID 只展示并统计一个版本。英文界面优先展示译文，并为回退的原文标记中文。 |
| `/search.xml` 和 `/en/search.xml` | 中文搜索收录原文。英文搜索优先收录译文，缺失时收录中文，每篇文章只出现一次。搜索匹配索引中的文本。 |
| `/rss.xml` 和 `/en/rss.xml` | 中文 RSS 收录已发布原文，英文 RSS 收录已发布译文。订阅源语言由 URL 决定，两版都包含摘要、完整正文和可用封面。分类和标签订阅源继续使用中文原文，并保留各自的标题。 |
| `/sitemap.xml` 与页面 SEO | 每个已发布的文章版本都有自己的 canonical URL。可用版本通过 `hreflang` 关联，中文原文为 `x-default`。分享短链的 canonical 指向原文，声明 `noindex, follow`，站点地图省略这条短链。 |

首页文档标题使用 `seo.homeTitle`，H1 使用站名。订阅源标题也取自 `seo.homeTitle` 及其站点翻译，缺省时回退到 `title`。文章的文档标题采用 `文章标题 | 站点名称`。文章页头提供 H1，构建时会调整 Markdown 标题层级并保留锚点。订阅源、搜索结果和 SEO 元数据中的适用链接会带上配置的 `base`。

两种正文版本共用评论存储路径。若原文指定了 `url`，就沿用这个值，否则使用 `/p/<source-id>/`。保持路径稳定可保留原有评论。分享短链使用公开 slug。新增内容后若文章 URL 仍返回 404，重启 `pnpm dev`，再用新一次的生产构建和预览确认。

## 配置独立页面

在 `src/content/pages/` 中保留相应的 Markdown 入口，并在 front matter 填写 `type: about`、`type: links` 或 `type: notes`。`title` 决定浏览器页面标题，页面组件从 `src/data/` 读取相应数据。若在 front matter 设置 `data: profile`，该页会读取 `src/data/profile.json`。

| 页面 | 数据文件 | 配置方式 |
| --- | --- | --- |
| 关于 About | `src/data/about.json` | `title` 设置页面可见的大标题，`sections` 管理模块及顺序。将模块的 `enabled` 设为 `false` 可隐藏它。最小配置为 `{"title":"About","sections":[]}`。 |
| 友链 Links | `src/data/links.json` | 在 `links` 中添加分组，每组填写 `class_name` 和 `link_list`。每项填写 `name`、`link`、`descr` 和可选的 `avatar`。通过站点中文词条翻译分组名和简介。准备空白站点时可用 `{"links":[]}`。 |
| 随想 Notes | `src/data/notes.json` | 按显示顺序向 `items` 添加条目。`content` 填中文原文，可选的 `translation` 填英文。英文为空时，英文界面也显示原文。添加译文时保留原有日期和媒体字段。 |

在随想的 `items` 数组中添加类似的对象。

```json
{
  "date": "2026-01-15",
  "content": "今天试用了新的笔记方法。",
  "translation": "I tried a new way to take notes today."
}
```

`theme.notes.strip` 限制随想的显示条数。将一条随想移到 `items` 前面，会让它更早显示。如果修改 `theme.notes.page` 或随想 Markdown 的 `url`、`slug`，同步修改菜单 URL。Markdown 中明确指定的 URL 或 slug 优先。也可以在 `site.config.ts` 中定义一个 `notesPath` 常量，让相关配置共用该路径。

## 配置功能

在 `src/site.config.ts` 中覆盖需要修改的字段。嵌套对象会与默认值合并，数组则整项替换。修改菜单、按钮或快捷键列表时，写入希望保留的全部条目。下表列出站点配置覆盖前的默认值。[配置定义](../src/lib/config.ts) · [主题默认值](../src/lib/defaults.json)

### 站点标识、语言与导航

| 配置键 | 默认值 | 设置方式与作用 |
| --- | --- | --- |
| `site`、`title`、`description`、`author.name` | 必填 | 填写公开站点的绝对 HTTP(S) 地址、站名、简介和作者名。`author.email` 为可选项。 |
| `base` | `"/"` | 设置部署前缀，首尾均保留斜杠。 |
| `locale`、`timeZone`、`pagination` | `"en"`、`"UTC"`、`10` | 设置默认界面语言（`en` 或 `zh-CN`）、日期显示时区，以及首页和归档的每页条数。条数须为正整数。 |
| `seo.homeTitle` | 回退到 `title` | 设置首页的 SEO 标题，也作为本地化订阅源标题的源文案。 |
| `menus` | `[]` | 设置桌面和移动端导航。条目使用 `name`，可填 `url`、`icon`、`action` 或 `children`。菜单会过滤指向已关闭页面的链接。 |
| `theme.site.name.class`、`theme.site.name.custom`、`theme.site.icon` | `"text"`、回退到站名、`"/img/icons/favicon.png"` | 设置品牌首页入口和站点图标。使用图片（`img`）或字体图标（`i_class`）时填写 `custom`。 |
| `theme.language.switch` | `true` | 关闭后隐藏语言切换入口，界面和分享短链使用 `locale`。已发布的双语 URL、RSS 和 `hreflang` 仍可访问。 |
| `theme.display_mode.type`、`theme.display_mode.switch` | `"auto"`、`true` | 显示模式可选 `auto`、`light` 或 `dark`。关闭切换时，即使访客保存过其他偏好，界面也会使用当前配置的模式。 |
| `theme.theme_color`、`theme.font` | 见默认配置 | 设置主题配色、基础字体和代码字体。正文阅读字号和间距由下文列出的 CSS 控制。 |
| `theme.nav.group_enable`、`theme.nav.group` | `true`、`{}` | 开启且至少有一个分组含链接时显示 Connect 按钮。品牌链接和窄屏首页按钮仍可用于返回首页。 |
| `theme.nav.right.random` | `true` | 在桌面和移动端导航显示随机文章入口。文章可用 `random: false` 排除自身。 |
| `theme.nav.right.custom`、`theme.nav.right.order` | 包含主题和 RSS 操作 | 设置导航自定义按钮及排序。保留 `id: "rss-feed"` 可让订阅快捷链接跟随界面语言。删除该按钮后，订阅源及自动发现链接仍可用。 |

### 首页、页面与侧栏

| 配置键 | 默认值 | 设置方式与作用 |
| --- | --- | --- |
| `theme.hometop.enable`、`theme.hometop.recommendList` | `true`、`[]` | 显示首页第一页的轮播。手动推荐可填写 `title`、`url`、`cover` 和 `label`。轮播识别语言版本 URL、分享短链和别名，按原文 ID 去重，跳过 `home: false` 的文章，再用符合条件的文章补足空位。单条推荐设为 `enable: false` 后，取消它的手动推荐位置。 |
| `theme.index_post_list.direction`、`theme.index_post_list.column`、`theme.index_post_list.cover` | `"column"`、`2`、`"both"` | `column` 模式下封面在文字上方。横向卡片支持 `left`、`right` 或交替排列的 `both`。CSS 根据视口调整布局和列数。 |
| `theme.page.about.enable` | `true` | 关闭后，构建省略关于页及其别名、菜单链接和站点地图条目。 |
| `theme.page.links.enable`、`theme.page.links.async_threshold` | `true`、`200` | 关闭后，构建省略友链页及其别名、菜单链接、站点地图条目和页脚的随机友链入口。`/links.json` 仍可用。条目超过阈值时，客户端优先使用页面内嵌数据，缺少内嵌数据时请求 JSON 接口。 |
| `theme.notes.enable`、`theme.notes.page` | `true`、`"/notes/"` | 控制随想页及其别名、菜单链接和站点地图条目是否发布，并设置默认路径。 |
| `theme.notes.style`、`theme.notes.strip`、`theme.notes.music` | `1`、`30`、`false` | 样式 `1` 为瀑布流，`2` 为带头像和日期的单列。`strip` 限制条数。音乐条目需填写 `aplayer.server` 和 `aplayer.id`。 |
| `theme.aside.home`、`theme.aside.post`、`theme.aside.page` | 见默认配置 | 分别设置首页、文章和普通页面的侧栏分组。`noSticky` 和 `Sticky` 使用逗号分隔的组件名。空字符串可清空相应分组。 |
| `theme.aside.my_card` | 见默认配置 | 设置作者卡片、头像、问候和链接。名称取自 `author.name`。 |
| `theme.aside.toc.post`、`theme.aside.toc.page` | 均为 `true` | 分别控制文章和普通页面的目录。页面必须有标题，并允许侧栏和目录。移动端工具栏的目录入口还需要 `theme.rightside.enable`。 |
| `theme.aside.tags.enable`、`theme.aside.tags.limit`、`theme.aside.tags.highlight_list` | `true`、`20`、`[]` | 设置侧栏标签可见性、最大显示数量和高亮项。移动菜单也读取数量限制和高亮项。 |
| `theme.aside.siteinfo.postcount`、`theme.aside.siteinfo.wordcount`、`theme.aside.siteinfo.updatetime`、`theme.aside.siteinfo.runtimeenable` | 均为 `true` | 分别控制文章数、字数、最后更新时间和运行时长。`theme.aside.siteinfo.runtime` 设置站点起始日期，页脚的起始年份也取自这一日期。 |
| `theme.footer.randomlink` | `false` | 友链开启且有条目时显示页脚的随机友链入口。页脚内容由 `theme.footer.information`、`theme.footer.group`、`theme.footer.links` 和 `theme.footer.beian` 设置。 |
| `theme.errorpage.recommendList` | `true` | 在 404 页显示推荐文章。通过 `theme.errorpage.text` 和 `theme.errorpage.img` 设置提示和配图。 |

### 阅读、搜索与媒体

| 配置键 | 默认值 | 设置方式与作用 |
| --- | --- | --- |
| `theme.post.default.cover` | `["/img/default-cover.svg"]` | 设置默认封面，取数组第一项。设为空数组后，没有封面的文章仍显示标题和可用的元信息。 |
| `theme.post.covercolor.enable`、`theme.post.covercolor.mode` | `true`、`"local"` | 控制封面取色。支持 `local`、`ave` 和 `api`。外部接口使用 `theme.post.covercolor.api`，`theme.post.covercolor.time` 设置缓存时长，单位为毫秒。 |
| `theme.post.meta.date`、`theme.post.meta.wordcount`、`theme.post.meta.readtime`、`theme.post.meta.locate` | `true`、`true`、`true`、`false` | 分别控制文章日期、字数、阅读时间和地点。地点取文章的 `locate` 或 `theme.post.default.locate`。 |
| `theme.post.share.enable` | `true` | 单独控制文章页尾的复制链接按钮，与点赞开关独立。 |
| `theme.related_post.enable`、`theme.related_post.limit`、`theme.related_post.date_type` | `true`、`3`、`"created"` | 设置关联文章的可见性、最多显示条数和日期类型。日期类型可选 `created` 或 `updated`。 |
| `theme.expire.enable` | `false` | 距上次更新达到 `theme.expire.time` 天后，显示文章时效提示。`position: "top"` 将提示放在正文上方，`text_prev` 和 `text_next` 用于设置提示文案。 |
| `theme.search.enable`、`theme.search.type`、`theme.search.tags` | `true`、`"local"`、`[]` | 设置搜索界面、建议标签和提供方（`local`、`algolia`、`docsearch`）。关闭搜索后，生成的搜索索引仍可访问。Algolia 和 DocSearch 使用浏览器端公开配置 `appId`、`apiKey` 和 `indexName`。 |
| `theme.search.local.preload`、`theme.search.local.CDN` | `true`、`"/search.xml"` | 控制本地搜索预加载和索引 URL。默认按界面语言选用索引，填写自定义 URL 后两种语言均使用该地址。 |
| `theme.highlight.enable`、`theme.highlight.copy`、`theme.highlight.line_numbers` | 均为 `true` | 控制 Shiki 高亮和增强代码块、复制按钮和行号。通过 `theme.highlight.themes` 和 `theme.highlight.max_height` 设置配色和折叠高度。关闭高亮后仍可阅读普通代码。 |
| `theme.katex.enable`、`theme.katex.copytex` | 均为 `true` | 控制公式渲染和复制。公式复制要求 KaTeX 已开启并且当前页面有已渲染的公式。 |
| `theme.mermaid`、`theme.chart`、`theme.typeit` | 均为 `true` | 分别启用 Mermaid、Chart.js 和 TypeIt，作用于对应的内容组件或打字效果。 |
| `theme.lazyload.enable` | `true` | 控制主题的 JavaScript 懒加载。`theme.lazyload.placeholder` 和 `theme.lazyload.errorimg` 设置占位图和失败提示图。Markdown 图片的原生懒加载独立生效。 |
| `theme.lightbox` | `"fancybox"` | 设置图片灯箱，空字符串可关闭。`mediumZoom` 需要额外提供对应脚本。 |
| `theme.loading.fullpage`、`theme.loading.pace` | `false`、`true` | 分别控制首屏加载层和页面导航进度条。 |

### 工具、音乐与其他集成

| 配置键 | 默认值 | 设置方式与作用 |
| --- | --- | --- |
| `theme.console.enable`、`theme.console.card.tags`、`theme.console.card.archive` | `false`、`true`、`"month"` | 控制全局控制台及其中的标签卡和按月归档卡。归档值设为空字符串时隐藏该卡片。 |
| `theme.rightside.enable`、`theme.rightside.hide.enable` | `false`、`true` | 控制右侧工具栏及其折叠设置组。`theme.rightside.hide.translate`、`theme.rightside.hide.mode` 和 `theme.rightside.hide.aside` 默认均为 `true`，对应入口还依赖简繁转换、主题切换或控制台。 |
| `theme.right_menu.enable`、`theme.right_menu.exclude`、`theme.right_menu.ctrlOriginalMenu` | `true`、`["music"]`、`false` | 设置自定义右键菜单、排除的页面类型，以及是否提示按 Ctrl 打开浏览器菜单。在 `theme.right_menu.custom_list` 增加自定义条目。 |
| `theme.translate.enable`、`theme.right_menu.translate` | 均为 `false` | 控制简繁字形转换及其右键入口。`theme.translate.defaultEncoding` 和 `theme.translate.translateDelay` 分别设置初始编码和转换延迟。工具栏入口由 `theme.rightside.hide.translate` 控制。 |
| `theme.keyboard.enable`、`theme.keyboard.list` | `false`、`[]` | 启用键盘快捷键。每项填写 `modifier` 和 `key`，并在 `action` 与 `url` 中选一项。 |
| `theme.capsule.enable` | `false` | 启用跨页面保留的音乐胶囊和右键音乐操作。通过 `theme.capsule.id`、`server`、`type` 和 `volume` 配置可用的 Meting 服务。 |
| `theme.music.enable`、`theme.music.mutex` | `false`、`true` | 控制音乐馆和播放器互斥。内置 `/music/` 需要 `theme.music.id`，播放器还会读取 `server`、`type`、`volume` 和 `order`。 |
| `theme.envelope.enable`、`theme.envelope.hover`、`theme.envelope.loop` | `false`、`true`、`true` | 控制留言弹幕页、悬停效果和循环。`theme.envelope.page` 默认为 `/message/`。用 `line` 和 `speed` 调整弹幕。页面通过 Valine 聚合留言。 |
| `theme.memorial.enable`、`theme.memorial.date` | `false`、`[]` | 在匹配的 `MM-DD` 日期应用全站灰度。构建时沿用站点时区。 |
| `theme.pwa.enable`、`theme.pwa.manifest` | `true`、`"/manifest.json"` | 控制应用清单和图标标签。使用本地 `.json` 或 `.webmanifest` 路径，并在 PWA 配置中设置颜色和图标。 |
| `theme.verify_site`、`theme.extends.head`、`theme.extends.body` | 均为 `[]` | 添加站点验证元数据和额外的 HTML。自定义标记会进入生成的页面。 |
| `theme.cdn`、`theme.meting_api` | 见默认配置 | 覆盖浏览器资源地址或音乐服务地址。修改后，在预览中加载相应组件进行确认。 |

迁移旧配置时，留意几个兼容字段。`hasCJKLanguage` 继承自上游，双语界面由 `theme.language.switch` 控制。`theme.aside.position` 默认是 `1`，生成 `data-aside-position`，切换位置需要配合 CSS。`theme.right_menu.music` 在运行时跟随音乐胶囊。最新评论使用下文的侧栏和控制台开关，`theme.comment.newest_comment.enable` 没有独立的显示入口。

## 接入评论与互动

### 开启评论

1. 部署评论服务。使用 Twikoo 时，将 HTTPS 服务地址或环境 ID 填到 `theme.twikoo.envId`。按部署需要填写 `region` 或 `option`。
2. 将下列设置合并到站点配置的 `theme` 中。需要给关于页或随想页开启评论时，在相应 Markdown 中填 `comment: true`。文章 front matter 可用 `comment: false` 隐藏该篇文章的评论和评论数。

   ```ts
   comment: { enable: true, use: "twikoo", card_count: true },
   twikoo: { envId: "https://comments.example.com" },
   post: { meta: { comment: true } },
   ```

3. 构建并检查两种语言的文章。Twikoo 使用共同的历史评论路径，计数包含回复。查询成功且结果为零时显示 `0`，尚未取得计数时显示 `—`。访问规则在评论服务端设置。

| 配置键 | 默认值 | 设置方式与作用 |
| --- | --- | --- |
| `theme.comment.enable`、`theme.comment.use` | `false`、`"twikoo"` | 选择评论提供方，也可用逗号分隔的列表。总开关控制渲染、初始化及关联入口，包括友链页的留言提示。 |
| `theme.comment.lazyload` | `false` | 评论组件接近视口时再加载。文章页头和卡片的计数有独立开关。 |
| `theme.comment.card_count`、`theme.post.meta.comment` | 均为 `false` | 分别控制文章卡片和文章页头的 Twikoo 评论计数。Valine 的页头评论数还需要 `theme.comment.count`。 |
| `theme.comment.sidebar`、`theme.console.recentComment.enable` | 均为 `false` | 控制侧栏和控制台的最新评论卡。侧栏须在相应分组加上 `newest_comment`，控制台卡片须开启控制台。聚合评论需要 Valine。 |
| `theme.recent_comments.enable`、`theme.recent_comments.page` | `false`、`"/recentcomments/"` | 设置最新评论页面和路径。`limit` 和 `cache` 控制列表大小和缓存。跨页聚合使用 Valine。 |
| `theme.comment.commentBarrage`、`theme.right_menu.commentBarrage` | 均为 `false` | 开启评论弹幕和右键菜单中的弹幕入口。跨页聚合使用 Valine。 |
| `theme.comment.count`、`theme.comment.pv`、`theme.post.meta.pv`、`theme.valine.visitor` | 均为 `false` | 控制 Valine 的评论计数和访客统计。页头评论数还需要对应的元信息开关，访客数需要 `theme.valine.visitor` 和两个 `pv` 开关。 |
| `theme.valine.style`、`theme.waline.pageview` | `true`、`false` | 分别控制 Valine 容器样式和 Waline 提供方自己的浏览量选项。 |
| `theme.comment.newest_comment.limit`、`theme.comment.newest_comment.storage`、`theme.console.recentComment.storage`、`theme.comment.avatar` | `5`、`0.5`、`0.2`、`"https://weavatar.com"` | 设置 Valine 聚合条数、缓存和头像服务。 |

其他评论提供方使用 `theme` 下各自的配置项。

| 提供方 | 设置 |
| --- | --- |
| `waline` | 填写 `theme.waline.serverURL`，可选 `pageview` 和 `option`。 |
| `valine` | 聚合需要 `theme.valine.appId`、`appKey` 和 `serverURLs`。其他设置包括 `avatar`、`visitor`、`style` 和 `option`。 |
| `artalk` | 设置 `theme.artalk.server`、`site` 和 `option`。 |
| `giscus` | 在自己的仓库开启 Discussions，再填写 `theme.giscus.repo`、`repo_id`、`category_id`、`mapping` 和 `theme`。 |

### 开启浏览量与点赞

`theme.interactions.enable` 默认是 `false`，`theme.interactions.endpoint` 默认为空字符串。开启时填写 HTTPS Worker 地址，地址应省略凭据、查询参数和片段。关闭后重新构建，页面会隐藏浏览和点赞总数及点赞按钮，前端也会停止请求该服务。Worker 和 D1 独立于 Twikoo 和静态站点部署。

1. 先在互动关闭的情况下发布静态站点。确认站点 `base` 下可访问 `/post-identities.json`。这个清单为每篇已发布文章列出一个原文 ID。
2. 为新站点准备 Worker 和 D1 数据库。在 `workers/interactions/wrangler.jsonc` 中替换 Worker 名称、自定义域名、D1 数据库和限流命名空间，保留 `DB`、`READ_LIMITER` 和 `WRITE_LIMITER` 的绑定名。
3. 将 `SITE_ORIGIN` 设置为站点的 HTTPS 来源，只填协议、主机和必要的端口。将 `SITE_BASE` 设置为站点的 `base`，例如 `/blog/`。需要从开发环境只读线上数字时，将允许的来源用逗号隔开后填入 `DEV_READ_ORIGINS`，例如 `http://localhost:4321,http://127.0.0.1:4321`。
4. 在 `wrangler.jsonc` 中填好自己的资源后，从仓库根目录执行下列 PowerShell 命令。将 `example-interactions` 换成新 D1 数据库的名称。应用数据库结构，按提示输入至少 32 个字符的随机 `COOKIE_SECRET`，然后部署。升级已有 Worker 时，保留原密钥，并遵循 Worker 指南的升级顺序。[Worker 指南](../workers/interactions/README.md) · [D1 数据库结构](../workers/interactions/schema.sql)

   ```powershell
   npx.cmd --yes wrangler@4.160.0 login
   npx.cmd --yes wrangler@4.160.0 d1 execute example-interactions --remote --config workers/interactions/wrangler.jsonc --file workers/interactions/schema.sql
   npx.cmd --yes wrangler@4.160.0 secret put COOKIE_SECRET --config workers/interactions/wrangler.jsonc
   npx.cmd --yes wrangler@4.160.0 deploy --config workers/interactions/wrangler.jsonc
   ```

5. 检查新 Worker 的 `/health` 是否返回 `ok: true` 和 `version: 2`。使用你站点的来源请求 `/v1/posts/<published-source-id>`，确认返回的统计值。填写 `theme.interactions.endpoint` 并设置 `theme.interactions.enable: true`，重新构建并发布前端。

文章卡片只读取总数。从正式站点打开已发布文章时，同一匿名访客对同一篇文章在滚动的 30 分钟内最多计一次浏览。两种语言版本共用互动 ID 和总数。允许的本地来源只读取已发布文章的总数，点击点赞会提示当前为只读，跳过写入。尚未读到的计数显示 `—`，成功返回的计数可以是 `0`。

## 维护样式与组件

| 调整目标 | 源文件 |
| --- | --- |
| 调整正文、段落间距和阅读宽度 | 正文使用 `0.9rem`，在视口宽度小于 768 CSS 像素时使用 `0.8rem`。段落外边距和文章卡片内边距有各自的规则。[阅读布局](../src/styles/layout/shell.css) |
| 调整桌面导航或移动端首页按钮 | [导航样式](../src/styles/layout/navigation.css) · [页头组件](../src/components/Header.astro) · [移动端浮层](../src/components/Overlays.astro) |
| 调整卡片、日期和计数位置 | [文章卡片](../src/styles/components/post-feed.css) · [集成样式微调](../src/styles/integrations/refinements.css) |
| 调整文章页头、标签和页尾操作 | [文章页样式](../src/styles/pages/post.css) |
| 调整独立页面的间距和卡片 | [关于页](../src/styles/pages/about.css) · [友链页](../src/styles/pages/links.css) · [随想页](../src/styles/pages/notes.css) |
| 添加站点专用样式覆盖 | [自定义样式表](../src/styles/custom.css) |

响应式分界按视口的 CSS 像素尺寸判断。每个分界使用 `(width < Npx)` 表示小屏布局、`(width >= Npx)` 表示大屏布局；临界值本身归入大屏。CSS 与 JavaScript 的 `matchMedia()` 条件必须保持一致。宽度分界为 1300、1200、900、768、600、480、360px；控制台另有 800px 高度分界，使用 `(height < 800px)` 表示矮屏布局。验收时检查略小于、等于和略大于分界的尺寸，并包含小数宽度。

维护功能时从共用实现入手，确保桌面和移动端的表现一致。

- 内容加载、路由、导航和页脚共用页面启用规则。修改时检查自定义 URL、别名和带片段的菜单链接。[页面启用规则](../src/lib/page-availability.ts)
- 评论策略统一管理提供方的可用性和单页规则，页面标记与浏览器端入口共用。浏览器端入口按需加载互动模块，应用响应前会核对当前页面。[评论策略](../src/lib/comment-policy.ts) · [浏览器端入口](../src/scripts/main.ts)
- 基础布局将默认语言配置交给页面，启用语言切换时另外提供另一种界面语言的配置。路由按原文 ID 索引文章版本。[基础布局](../src/layouts/Base.astro) · [路由生成](../src/lib/routes.ts)
- 轮播会识别推荐项的语言路径、别名和短链。首页列表按可见性、置顶优先级和日期处理文章。[轮播组件](../src/components/HomeTop.astro) · [内容工具](../src/lib/content.ts)

## 验收与发布

从仓库根目录运行以下命令，部署前预览生成的 `dist/`。Worker 测试使用内存数据库和本地测试数据，覆盖只读与写入流程。

```sh
pnpm check
node --test workers/interactions/worker.test.mjs
pnpm build
pnpm preview
```

### 验收清单

准备一篇已发布的双语文章、一篇没有译文的中文文章和一篇草稿作为测试数据。浏览器回归测试可使用隔离的站点配置，或拦截并模拟服务请求。

| 检查项目 | 预期结果 |
| --- | --- |
| 手机、平板和电脑 | 在 390px、820px 和 1440px 下，以中英两种语言访问导航、随想、友链、关于和文章页。在窄屏滚动带有评论和长 URL 的文章。页面宽度不超出视口，导航仍可操作，触屏上的友链简介仍可阅读。 |
| 双语阅读和分享 | 打开两个直链并双向切换语言，测试带查询参数和标题锚点的 URL。检查分享操作是否复制标题和短链，短链是否遵循已保存的语言偏好，以及缺少译文时是否回退到中文。 |
| 功能开关 | 关闭评论、互动、语言和主题切换，以及需要测试的可选页面。预先保存旧偏好，再检查界面是否使用配置的语言和模式。确认入口、可选路由、别名和站点地图条目已移除，并在网络面板确认已关闭服务的请求数为零。 |
| 首页文章选择 | 准备一篇置顶文章、一篇 `home: false` 的文章，以及两条指向同一篇原文的推荐。确认轮播去重、跳过隐藏文章并补齐可展示项。置顶仅影响轮播下方的列表，隐藏但已发布的文章仍可通过直链和 RSS 访问。 |
| 评论和计数 | 在隔离测试中打开文章列表，在中文文章中点赞，再从英文文章中取消。检查同步的计数、共用的 Twikoo 评论区、已允许的本地来源是否只读，以及 `0` 和 `—` 的状态。 |
| SEO、搜索和 RSS | 检查首页标题和 H1、文章 canonical URL、相互对应的 `hreflang`，以及两种订阅源的标题和内容。核对 `/sitemap.xml`、短链的 `noindex`、英文搜索回退和草稿排除。使用实际部署前缀再检查一次。 |
| 线上服务冒烟测试 | 部署后，在自己的环境中检查评论提供方、Worker 健康检查、实际 HTTPS Cookie 和 D1 行为。本地测试覆盖 SQL 触发器、重试、访客隔离、允许的来源和未知文章 ID。 |

### 部署与核对 Git 差异

将 `dist/` 部署到静态托管服务，或使用仓库自带的 GitHub Pages 工作流。使用 GitHub Pages 时，将发布来源选为 GitHub Actions，并按公开地址设置 `site` 和 `base`。推送到 `main` 或手动触发时，工作流会执行构建。部署成功后，工作流还可提交自动生成的最近文章区块。[部署工作流](../.github/workflows/deploy.yml)

`pnpm build` 也会更新 `README.md` 和 `README.zh-CN.md` 的最近文章区块，两份文件都列出最新的两篇文章。同一篇文章只占一个位置。英文 README 优先使用译文，缺少时回退到原文。中文 README 使用原文。封面和链接使用绝对公开 URL。每份 README 需要保留一对下列标记，在标记外编辑介绍文案，并在构建后核对两份文件。

```html
<!-- RECENT-POSTS:START -->
<!-- RECENT-POSTS:END -->
```

```sh
git status --short
git diff --check
git diff --stat
```

| 忽略项 | 用途 |
| --- | --- |
| `node_modules/`、`dist/`、`.astro/` | 本地依赖、构建产物和框架生成文件。 |
| `.env`、`.env.*` | 环境变量文件。`.env.example` 是例外，可用于记录变量名和占位值。 |
| `.wrangler/`、`.dev.vars`、`.dev.vars.*` | 本地 Worker 状态和变量。 |
| `.DS_Store` | Finder 元数据。 |

Git push 发送提交。忽略规则适用于尚未跟踪的文件。已跟踪的草稿、源码和资源随所属提交进入 Git 历史。`draft: true` 控制草稿是否出现在构建产物中。[忽略规则](../.gitignore)
