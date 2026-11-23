# HarkerX Harbor 配置与验收

## 配置入口

`src/site.config.ts` 管理站点标识、菜单和功能开关。支持的选项及默认值见 `src/lib/defaults.json`。修改后用 `pnpm dev` 预览，用 `pnpm check` 和 `pnpm build` 验证。

| 功能 | 配置项 | 关闭后的行为 |
| --- | --- | --- |
| Twikoo 评论 | `theme.comment.enable` | 停止渲染和初始化评论，隐藏相关入口及 Links 留言提示。默认关闭。启用时设置 `theme.comment.use: "twikoo"` 与 `theme.twikoo.envId`。单篇文章可用 `comment: false`。 |
| 评论数量 | `theme.comment.card_count`、`theme.post.meta.comment` | 分别隐藏列表卡片和文章页头的评论数量。 |
| 文章浏览量与点赞 | `theme.interactions.enable` | 隐藏首页和文章页的浏览及点赞统计、点赞按钮。页面停止加载统计模块和请求统计服务。启用时设置 `theme.interactions.endpoint` 为 Worker 的 HTTPS 地址。 |
| 文章末尾分享 | `theme.post.share.enable` | 隐藏复制按钮，可独立于浏览量和点赞开关使用。 |
| 随想 | `theme.notes.enable` | 省略 Notes 路由、相应别名、菜单和站点地图条目。`theme.notes.style` 可选瀑布流或单列。 |
| 友链 | `theme.page.links.enable` | 省略 Links 路由、相应别名、菜单、站点地图和页脚随机友链入口。`/links.json` 继续提供资源数据。 |
| 关于 | `theme.page.about.enable` | 省略 About 路由、相应别名、菜单和站点地图条目。 |
| 昼夜切换 | `theme.display_mode.switch` | 隐藏各处切换入口并禁用切换动作。由 `theme.display_mode.type` 设为 `light`、`dark` 或启动时根据系统偏好决定的 `auto`。 |
| 中英文切换 | `theme.language.switch` | 界面及文章分享短链使用顶层 `locale`。双语文章直链、RSS 及 hreflang 继续供访问。 |
| 左上角四瓣 Connect 按钮 | `theme.nav.group_enable` | 隐藏 Connect 按钮及分组，品牌链接和窄屏 Home 继续返回首页。 |
| 首页顶部轮播 | `theme.hometop.enable` | 隐藏顶部轮播。`recommendList` 控制手动推荐顺序。 |
| 搜索、导航随机文章 | `theme.search.enable`、`theme.nav.right.random` | 分别隐藏搜索和导航随机文章入口。搜索索引继续作为静态文件生成，文章内的随机浏览入口由相关组件管理。 |

## 内容、样式与后端

- 页面的版本化内容在 `src/data/about.json`、`src/data/links.json` 和 `src/data/notes.json`。默认 Notes 地址由 `site.config.ts` 中的 `notesPath` 同时提供给菜单和 `theme.notes.page`。若在 Notes Markdown 页显式设置 `url` 或 `slug`，请同步相应的菜单项。
- 界面语言和站点标题由 `locale`、`title`、`description` 和 `seo.homeTitle` 等选项控制。这个站点的双语切换支持 `en` 和 `zh-CN`。站点特有的中文翻译维护在 `src/i18n/site.zh-CN.json`，文章的对照翻译在 `src/content/translations/`。首页和归档的分页大小由 `pagination` 控制。
- 页面和组件的样式在 `src/styles/`，按基础样式、布局、页面和集成模块组织。`src/styles/custom.css` 保留给站点自行添加覆盖规则。
- 关闭前端开关只影响重新构建的网站。Twikoo 需要自己的服务。浏览、点赞需要独立的 Cloudflare Worker、D1、限流绑定和密钥。配置新站点或子目录部署时，请按 [Worker 指南](../workers/interactions/README.md) 设置服务域名、`SITE_ORIGIN` 和 `SITE_BASE`。

## 代码优化

- `page-availability.ts` 提供页面类型判定。内容加载、路由、桌面和移动菜单以及页脚共用此规则，关闭显式 Markdown 页面时也会一并去掉它的别名。菜单会识别页面自定义 URL 以及带锚点的本地链接。
- 评论配置集中处理提供方名单和全站开关。内容区和浏览器按钮共用页面评论策略。Valine 聚合专用的路由数据按需生成，Twikoo 中英文共用历史评论路径。
- `main.ts` 按页面需求加载互动模块。现有配置开启且页面含有统计或点赞组件时才加载，页面切换过程中会检查对应页面的生命周期。
- `Base.astro` 将默认语言配置直接交给页面，只为另一语言生成额外配置，并在关闭语言切换时省略该配置。文章路由按身份预先索引中英文 URL。
- `HomeTop.astro` 索引文章路径，在手动推荐中识别中英文正式地址、分享短链和历史别名。按文章身份去重并统一应用 `home: false`。首页下方仍按置顶优先级和日期排列。

## 此前功能开关验收记录

| 检查 | 结果 |
| --- | --- |
| Astro 类型和组件检查 | 165 个文件，0 错误、0 警告、0 提示。 |
| 生产构建 | 当前配置生成 26 页。独立关闭开关的配置生成 23 页。带首页置顶、隐藏、别名和重复推荐测试数据的配置生成 27 页。 |
| 站点浏览器验收 | 59 项通过，0 个未捕获异常。默认配置覆盖 390px、820px、1440px 下的主题、语言、Notes、Links、About、分享文本与页面宽度。 |
| 关闭开关验收 | 预存旧语言及主题偏好后，页面仍采用配置的中文界面和固定深色。验证短链、双语直链、菜单、站点地图与禁用功能的界面。统计和评论请求为 0。 |
| 首页文章验收 | 手动推荐的隐藏文章和重复别名被排除，轮播补入可展示文章。置顶只作用于下方列表。隐藏文章仍出现在 RSS 且可访问直链。 |
| 评论及统计浏览器回归 | 14 项通过。首页读取统计，中文点赞、英文取消，页头和页尾同步计数。Twikoo 在中英文文章里使用同一个评论路径。 |
| 交互 Worker | 27 项本地测试通过。 |
| 补丁格式 | `git diff --check` 通过。 |

验收使用静态构建、浏览器设备模拟和本地拦截的服务响应。线上连接、真实访客 Cookie 和生产数据库写入属于部署环境验收。Twikoo 的正文评论与继承的 Valine 聚合功能各自使用对应提供方。
