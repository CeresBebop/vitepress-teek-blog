import { defineConfig } from 'vitepress'
import { defineTeekConfig } from 'vitepress-theme-teek/config'
import { githubIcon, houseIcon } from 'vitepress-theme-teek/icons'

/* ------------------------------------------------------------------ *
 * 部署前按需替换这 4 个常量
 * ------------------------------------------------------------------ */
const SITE_NAME = "Ceres's Notes"
const SITE_DESCRIPTION = '记录前端工程、静态站点与知识管理的思考与实践。'
const SITE_URL = 'https://blog.example.com' // sitemap hostname / OpenGraph url
const AUTHOR = 'Ceres'

/** 填好下面的 Giscus 参数后，改为 true 即开启评论；默认关闭，不产生外部请求 */
const ENABLE_GISCUS = false

/* ------------------------------------------------------------------ *
 * Teek 主题配置（字段均来自 vitepress-theme-teek@1.6.3 的 .d.ts）
 * ------------------------------------------------------------------ */
const teekConfig = defineTeekConfig({
  // —— 首页模式：Teek 原生博客首页 ——
  teekTheme: true,
  teekHome: true,
  vpHome: false,
  homeCardListPosition: 'right',
  homeCardSort: ['topArticle', 'category', 'tag', 'friendLink', 'docAnalysis'],
  themeSize: 'default',
  pageStyle: 'default',
  loading: false,
  sidebarTrigger: true,

  // —— 博主信息（右侧栏第一张卡片）——
  author: { name: AUTHOR, link: '/about/' },
  blogger: {
    name: AUTHOR,
    slogan: '写代码，也写笔记。公告会更新在这里。',
    shape: 'circle',
    // avatar: '/avatar.png', // 把头像放进 docs/public/ 后取消注释，空值不会 404
  },
  banner: {
    enabled: true,
    bgStyle: 'pure', // 纯色背景，不用花哨动效
    pureBgColor: '#2f6f6b',
    textColor: '#ffffff',
    description: '前端工程 · 静态站点 · 知识管理',
    descStyle: 'default',
  },
  social: [
    { name: '归档', icon: houseIcon, link: '/pages/archives' },
    { name: 'GitHub', icon: githubIcon, link: 'https://github.com/CeresBebop' },
  ],

  // —— 文章列表与阅读信息 ——
  post: {
    postStyle: 'card',
    coverImgMode: 'small',
    showCapture: true, // 无 <!-- more --> 时自动截取摘要
    moreLabel: '阅读全文 →',
  },
  page: { pageSize: 8 },
  articleAnalyze: {
    showIcon: true,
    dateFormat: 'yyyy-MM-dd',
    dateUTC: false,
    showCreateDate: true,
    showUpdateDate: true,
    showAuthor: true,
    showCategory: true,
    showTag: true,
  },
  breadcrumb: { enabled: true, showCurrentName: false },
  backTop: { enabled: true, content: 'progress' },
  codeBlock: { enabled: true, langTextTransform: 'uppercase', collapseHeight: 700 },

  // —— 分类 / 标签 / 精选 / 友链 ——
  category: { path: '/categories', limit: 8, moreLabel: '更多 →' },
  tag: { path: '/tags', limit: 16, moreLabel: '更多 →' },
  topArticle: { enabled: true, limit: 5 },
  friendLink: {
    list: [
      { name: 'VitePress', desc: '静态站点生成器', link: 'https://vitepress.dev' },
      { name: 'Teek', desc: '博客主题', link: 'https://vp.teek.top' },
    ],
  },

  // —— 评论：默认关闭；provider 为 '' 时不会加载 Giscus 脚本 ——
  comment: {
    provider: ENABLE_GISCUS ? 'giscus' : '',
    options: {
      repo: 'OWNER/REPO', // ← 换成 '你的用户名/你的仓库名'
      repoId: 'REPO_ID',
      category: 'General',
      categoryId: 'CATEGORY_ID',
      mapping: 'pathname',
      strict: '0',
      reactionsEnabled: '1',
      emitMetadata: '0',
      inputPosition: 'bottom',
      lang: 'zh-CN',
    },
  },

  // —— 统计占位（Teek 原生 siteAnalytics 是数组）——
  // siteAnalytics: [
  //   { provider: 'umami', options: { id: 'WEBSITE_ID', src: 'https://analytics.example.com/script.js' } },
  // ],
})

const searchTranslations = {
  button: {
    buttonText: '搜索文档',
    buttonAriaLabel: '搜索文档',
  },
  modal: {
    displayDetails: '显示详情',
    resetButtonTitle: '清除查询条件',
    backButtonTitle: '返回',
    noResultsText: '没有找到相关结果',
    footer: {
      selectText: '选择',
      selectKeyAriaLabel: '回车键',
      navigateText: '切换',
      navigateUpKeyAriaLabel: '上箭头',
      navigateDownKeyAriaLabel: '下箭头',
      closeText: '关闭',
      closeKeyAriaLabel: 'Esc 键',
    },
  },
}

export default defineConfig({
  // defineTeekConfig 会把 vite / markdown 插件、ignoreDeadLinks 等放到顶层，必须展开
  ...teekConfig,
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  lang: 'zh-CN',
  cleanUrls: true,
  sitemap: { hostname: SITE_URL },
  head: [
    ...(teekConfig.head ?? []),
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:title', content: SITE_NAME }],
    ['meta', { property: 'og:description', content: SITE_DESCRIPTION }],
    ['meta', { property: 'og:url', content: SITE_URL }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],
  themeConfig: {
    // 主题侧的全部 Teek 配置同样来自展开结果，不能遗漏
    ...teekConfig.themeConfig,

    nav: [
      { text: '首页', link: '/' },
      { text: '文章', link: '/pages/archives' },
      { text: '分类', link: '/categories' },
      { text: '标签', link: '/tags' },
      { text: '关于', link: '/about/' },
    ],

    search: {
      provider: 'local',
      options: {
        translations: searchTranslations,
        detailedView: true,
      },
    },

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: { text: '最后更新于' },

    // 数学公式 / Mermaid 默认不引入重型依赖，开启方式见 README.md
    // markdown: {
    //   lineNumbers: true, // 若想在全局强制开启行号；Teek codeBlock 已接管代码块
    // },
  },
})
