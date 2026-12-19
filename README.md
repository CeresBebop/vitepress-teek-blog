# Ceres's Notes

基于 **VitePress 1.6.x** + **vitepress-theme-teek 1.6.x** 的中文技术博客 / 知识库模板。
全部定制通过 `teekConfig`、官方插槽约定的 frontmatter 与 CSS 变量完成，不拷贝主题源码、不重写内置组件。

## 本地开发

要求 Node.js 20 / 22 LTS，包管理器统一 `pnpm`。

```bash
pnpm install
pnpm docs:dev       # http://localhost:5173
pnpm docs:build     # 产物：docs/.vitepress/dist
pnpm docs:preview
```

安装时已锁定：`vitepress@1.6.4`、`vitepress-theme-teek@1.6.3`（见 `pnpm-lock.yaml`），
不使用 `2.0.0-alpha`。

## 部署（Cloudflare Pages）

- 构建命令：`pnpm docs:build`
- 输出目录：`docs/.vitepress/dist`
- Node.js 版本：20 或 22（在 Pages 的「环境变量」里设 `NODE_VERSION = 22`）
- 开启 pnpm：Pages 会自动识别 `pnpm-lock.yaml`；若未生效，设置 `PNPM_VERSION = 9`

仓库根目录已带 `wrangler.toml`，也可以用 `wrangler pages deploy docs/.vitepress/dist` 手动发布。
若改用 GitHub Pages / Vercel，构建命令与输出目录保持不变。

## 部署前请替换的占位内容

| 位置 | 占位值 | 说明 |
| --- | --- | --- |
| `docs/.vitepress/config.mts` | `Ceres's Notes` | 站点名称 |
| `docs/.vitepress/config.mts` | `https://blog.example.com` | 站点域名，用于 sitemap 与 OpenGraph |
| `docs/.vitepress/config.mts` | `Ceres` / GitHub 链接 | 作者名与社交链接 |
| `docs/.vitepress/config.mts` | `OWNER/REPO`、`REPO_ID`、`CATEGORY_ID` | Giscus 参数 |
| `docs/public/favicon.svg` | 已有示例文件 | 可替换为你的 favicon |

头像、封面图 **`docs/public/` 下没有预置文件，配置里也没有引用不存在的路径**。
需要时把图片放进 `docs/public/`，再在 `blogger.avatar` 或文章 frontmatter 的 `coverImg` 中写 `/avatar.png`、`/cover-1.png` 等。

## 目录结构

```text
docs/
├─ index.md                     # Teek 博客首页（layout: home）
├─ categories.md                # 分类页（categoriesPage: true）
├─ tags.md                      # 标签页（tagsPage: true）
├─ about/index.md               # 关于页
├─ pages/archives.md            # 归档页（layout: TkArchivesPage）
├─ posts/                       # 日常博文
│  ├─ hello-vitepress-teek.md
│  └─ knowledge-base-workflow.md
├─ public/
│  └─ favicon.svg               # 唯一预置静态资源，避免 404
└─ .vitepress/
   ├─ config.mts                # 站点 + Teek 配置
   └─ theme/
      ├─ index.ts               # 直接复用 Teek 官方主题入口
      └─ style/custom.css       # 仅用真实存在的 CSS 变量微调
```

首页右侧栏使用 Teek 原生卡片：`topArticle`（精选）、`category`、`tag`、`friendLink`、`docAnalysis`（站点信息）。
Teek 1.6.x 没有独立的「归档卡片 / 公告卡片」组件，因此归档通过顶部导航与博主卡 social 链接进入，
公告文案放在博主卡 slogan 中；如需独立卡片，可用 Teek 提供的 `teek-home-after` 等插槽自行插入，无需改动主题源码。

## 常用扩展（默认关闭，按需开启）

### Giscus 评论

去 <https://giscus.app/zh-CN> 生成参数，填入 `config.mts` 的 `comment.options`，
再把常量 `ENABLE_GISCUS` 改成 `true`。默认 `provider: ''`，不会产生任何外部请求或控制台报错。

### 公告弹窗

Teek 的公告内容来自 `teek-notice-content` 插槽。要启用时：
把 `notice.enabled` 设为 `true`，并在自定义 Layout 中包裹 `TeekConfigProvider(TkLayout)` 后提供该插槽；
不要只开 `enabled` 而不给内容，否则会出现空弹窗。

### 数学公式（KaTeX）

```bash
pnpm add -D markdown-it-katex katex
```

在 `config.mts` 的 `markdown.config` 中注册插件，并在 `head` 引入 `katex/dist/katex.min.css`，
文章里即可用 `$E=mc^2$` 与 `$$...$$`。默认不安装，保持构建轻量。

### Mermaid 流程图

```bash
pnpm add -D vitepress-plugin-mermaid mermaid @mermaid-js/mermaid-cli
```

按插件文档包装 `defineConfig` 并在 `head` 注入 Mermaid 资源；默认配置不引入，避免无谓的构建体积。

### 统计

Teek 原生 `siteAnalytics` 是数组，示例（已注释在 `config.mts` 中）：

```ts
siteAnalytics: [{ provider: 'umami', options: { id: 'WEBSITE_ID', src: 'https://analytics.example.com/script.js' } }]
```

Cloudflare Web Analytics 可在 Pages 控制台一键开启，无需改代码。
