---
title: 把博客当知识库：目录与元数据约定
date: 2026-12-19
categories:
  - 知识管理
tags:
  - 知识库
  - Frontmatter
  - Markdown
description: 用一致的目录结构与 Frontmatter 字段，让日常博文同时成为可检索的知识库条目。
---

# 把博客当知识库：目录与元数据约定

博客偏向时间线，知识库偏向主题检索。两者并不冲突：只要每篇文章都有稳定的元数据，
时间线可以自然沉淀为主题索引。

<!-- more -->

## 目录划分

```text
docs/
├─ posts/        # 日常博文，按时间累积
├─ pages/        # 归档等功能页
├─ categories.md # 分类索引（categoriesPage: true）
├─ tags.md       # 标签索引（tagsPage: true）
└─ about/        # 关于页
```

## Frontmatter 模板

```yaml
---
title: 文章标题
date: 2026-12-19
categories:
  - 知识管理
tags:
  - Markdown
description: 一两句话说明这篇文章解决什么问题
# coverImg: /cover.png  # 可选，图片放 docs/public/
---
```

::: tip
`categories` 用数组写，Teek 会自动聚合成首页右侧的分类卡片；不要写成逗号分隔的字符串。
:::

## 字段用途速查

| 字段 | 用途 | 是否必填 |
| --- | --- | --- |
| `title` | 文章标题与搜索索引 | 必填 |
| `date` | 发布日期、排序、归档分组 | 必填 |
| `categories` | 首页分类卡片与分类页 | 建议填 |
| `tags` | 首页标签卡片与标签页 | 建议填 |
| `description` | 首页摘要、SEO 描述 | 建议填 |
| `coverImg` | 卡片封面 | 可选 |

## 摘要截断

在正文里插入 `<!-- more -->`，该标记之前的内容会作为首页卡片摘要；
不写时 Teek 会自动截取前 300 个字符。前者更可控。
