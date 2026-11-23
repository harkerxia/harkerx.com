import { defineSolitudeConfig, type ThemeLink } from "./lib/config";

// Shared by the Connect menu and profile card.
const socialLinks: ThemeLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/harkerxia",
    icon: "fab fa-github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/harkerxia/",
    icon: "fab fa-linkedin",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/harker_xia/",
    icon: "fab fa-instagram",
  },
  { name: "Email", url: "mailto:harkerxia@gmail.com", icon: "fas fa-envelope" },
];
// Use one path for the Notes menu item and the built-in Notes page.
const notesPath = "/notes/";

export default defineSolitudeConfig({
  site: "https://harkerx.com/",
  title: "HarkerX Harbor",
  locale: "en",
  seo: { homeTitle: "HarkerX Harbor | Tech, Ideas & Beyond" },
  description: "A harbor for all kinds of thoughts.",
  author: { name: "HarkerX" },
  menus: [
    {
      name: "Library",
      children: [
        { name: "All posts", url: "/archives/", icon: "fas fa-folder-closed" },
        { name: "Categories", url: "/categories/", icon: "fas fa-clone" },
        { name: "Tags", url: "/tags/", icon: "fas fa-tags" },
      ],
    },
    { name: "Notes", url: notesPath },
    { name: "About", url: "/about/" },
    { name: "Links", url: "/links/" },
  ],
  theme: {
    comment: { enable: true, use: "twikoo", card_count: true },
    twikoo: { envId: "https://comments.harkerx.com" },
    interactions: { enable: true, endpoint: "https://stats.harkerx.com" },
    post: { share: { enable: true }, meta: { comment: true } },
    // With switching disabled, use locale and display_mode.type.
    language: { switch: true },
    display_mode: { type: "auto", switch: true },
    nav: {
      group_enable: true,
      group: { Connect: socialLinks },
      right: { random: true },
    },
    search: { enable: true },
    page: { about: { enable: true }, links: { enable: true } },
    hometop: {
      enable: true,
      recommendList: [
        {
          title: "从零开始搭建个人博客",
          url: "/zh/p/blog/",
          cover: "/img/covers/blog.png",
          label: "Experience",
        },
        {
          title: "史上最全翻墙教程",
          url: "/zh/p/vpn/",
          cover: "/img/covers/vpn.png",
          label: "Technologies",
        },
        {
          title: "VSCode的安装及环境配置",
          url: "/zh/p/vscode/",
          cover: "/img/covers/vscode.png",
          label: "Experience",
        },
      ],
    },
    aside: {
      my_card: {
        description: "Just writing stuff.<br />Stay if you like.",
        information: socialLinks,
      },
    },
    notes: {
      enable: true,
      page: notesPath,
      // 1: Responsive waterfall cards; 2: Single-column feed with author and date.
      style: 2,
    },
  },
});
