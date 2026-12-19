---
title: 用 VitePress + Teek 搭一个中文技术博客
date: 2026-12-18
categories:
  - 前端工程
tags:
  - VitePress
  - Teek
  - 静态站点
description: 从零配置 VitePress 1.x 与 vitepress-theme-teek 1.6.x，做出带博客首页、分类标签和本地搜索的中文站点。
# coverImg: /cover-hello.png  # 把图片放进 docs/public/ 后取消注释
---

# 用 VitePress + Teek 搭一个中文技术博客

静态站点的最大优势是「内容归你、渲染归构建器」。VitePress 负责 Markdown 到静态 HTML 的转换，
Teek 主题负责博客首页、文章卡片、分类标签等现成视图，我们只写站点配置和文章。

<!-- more -->

::: tip
版本要锁在 VitePress `1.x` 与 Teek `1.6.x`。`2.0.0-alpha` 尚未稳定，不要用于生产博客。
:::

## 最小配置骨架

主题配置由 `defineTeekConfig` 生成，再展开进 `defineConfig`，两处都不能漏：

```ts
import { defineConfig } from 'vitepress'
import { defineTeekConfig } from 'vitepress-theme-teek/config'

const teekConfig = defineTeekConfig({
  teekTheme: true,
  teekHome: true,
  homeCardListPosition: 'right',
  homeCardSort: ['topArticle', 'category', 'tag', 'friendLink', 'docAnalysis'],
})

export default defineConfig({
  ...teekConfig,
  title: "Ceres's Notes",
  lang: 'zh-CN',
  themeConfig: {
    ...teekConfig.themeConfig,
    search: { provider: 'local' },
  },
})
```

## 配置项对照

| 需求 | 推荐做法 | 是否需要自定义组件 |
| --- | --- | --- |
| 博客首页 | `teekHome: true` + `layout: home` | 否 |
| 文章卡片 | `post.postStyle: 'card'` | 否 |
| 字数 / 阅读时长 | `vitePlugins.docAnalysis` 默认开启 | 否 |
| 面包屑 / 返回顶部 | `breadcrumb`、`backTop` | 否 |
| 中文搜索文案 | `themeConfig.search.options.translations` | 否 |
| 卡片圆角 | CSS 变量 `--tk-home-card-border-radius` | 否 |

## 搜索与代码阅读

VitePress 本地搜索不需要后端，构建时会生成索引。代码块的行号由 `markdown.lineNumbers` 控制，
一键复制是默认能力；Teek 的 `codeBlock` 配置则负责折叠与语言标签样式。

写样式前先核对主题实际导出的变量名，例如：

```css
html[tk-theme-size] {
  --tk-home-card-border-radius: 12px;
  --vp-font-family-base: 'PingFang SC', 'Noto Sans SC', sans-serif;
}
```

## 小结

先用原生配置把所有能力跑通，再考虑插槽和自定义样式；这样升级主题时冲突最少。
