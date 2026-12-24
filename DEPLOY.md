# 部署到 unipowerlogix.org

站点已按 `https://unipowerlogix.org` 做好 SEO 配置（canonical、Open Graph、结构化数据、sitemap、robots）。本文件是部署步骤。

## 域名现状

| 项目 | 值 |
|---|---|
| 域名 | `unipowerlogix.org` |
| 注册商 | Namecheap（2026-12-23 注册，2027-12-23 到期） |
| 当前 NS | `dns1.namecheaphosting.com` / `dns2.namecheaphosting.com` |
| 当前解析 | 根域与 www 都指向 `104.207.79.168`（Namecheap 停放页） |

部署时需要把这两处指向替换掉：要么改 NS 交给 Cloudflare，要么在 Namecheap DNS 里删掉旧的 A 记录、换成新主机的记录。

## 构建产物

```bash
npm install
npm run build
```

`dist/` 内容：

| 路径 | 说明 |
|---|---|
| `index.html` | 应用入口（含 Organization / WebSite JSON-LD） |
| `assets/*.js` `assets/*.css` | 打包后的脚本与样式 |
| `assets/images/*.jpg` | 站点配图（本地托管，不依赖第三方 CDN） |
| `assets/images/og-cover.jpg` | 1200×630 社交分享封面 |
| `fonts/*.woff2` | Archivo / Public Sans（自托管） |
| `robots.txt` | 允许抓取，并声明 Sitemap |
| `sitemap.xml` | 16 条 URL |
| `wrangler.jsonc`（仓库根目录） | Workers 静态资源配置：`assets.directory = ./dist`，SPA 深链接回退 |

## Cookie 同意与 Consent Mode v2

`src/utils/analytics.js` 在加载 GA4 之前先写入 Google Consent Mode v2 默认值：全球默认 `granted`，EEA 30 国 + 英国 + 瑞士（`EEA_REGIONS`）默认 `denied`，因此这些地区的访客在点击「Accept analytics」之前不会写入 `_ga` Cookie。同意条 `CookieConsent.jsx` 只在浏览器挂载后出现（预渲染 HTML 不含它），选择保存在 `localStorage['upl-cookie-consent']`，页脚「Cookie settings」可随时重新打开，隐私说明在 `/privacy`。新增或调整同意范畴时同时改 `analytics.js` 的 `GRANTED` / `DENIED` 常量。

## 当前托管：Cloudflare Workers 静态资源

仓库已连接 Cloudflare Workers Builds（Worker 名 `unipower-logistics`）。根目录的 `wrangler.jsonc` 声明：

- `assets.directory`: `./dist`
- `assets.not_found_handling`: `single-page-application`（SPA 深链接回退到 `index.html`）
- `compatibility_date`: `2026-12-23`

构建命令 `npm run build`，Cloudflare 端部署命令 `npx wrangler deploy`。深链接回退由 `not_found_handling` 负责：不再放 `_redirects`，Workers 静态资源会把它判成无限循环（`/* /index.html 200` 会把 `/index.html` 再重写回自身）。

`npm run build` 现在是两步：`vite build` 产出客户端包，`node scripts/prerender.mjs` 再把 28 条路由逐条渲染成静态 HTML（`dist/<path>.html`，根路径写 `dist/index.html`），同时生成 `dist/sitemap.xml`。`wrangler.jsonc` 的 `html_handling` 默认 `auto-trailing-slash`，`/lanes/xxx` 会直接命中 `dist/lanes/xxx.html` 并返回 200，不带尾斜杠。新增页面时把它写进 `src/seo/routes.js` 的 `ALL_PATHS` 即可。

### 统计与转化（GA4）

- 在 Cloudflare 该 Worker 的 Settings → Variables and Secrets 里加 `VITE_GA4_ID` = `G-XXXXXXXXXX`（或直接改 `src/utils/analytics.js` 里的 `FALLBACK_GA4_ID`），重新部署即生效；留空时不加载任何统计脚本。
- 自动事件：`page_view`（每次路由切换）、`generate_lead`（报价表单 / 联系表单通过校验并提交）、`contact_whatsapp_click`、`contact_phone_click`、`contact_email_click`、`portal_click`（邮箱、电话、WhatsApp、注册门户链接，由 `src/utils/analytics.js` 统一监听）。

> 不要沿用 Pages 的旧指引：新版 Cloudflare 控制台把 Pages 收进了 Compute → Workers & Pages，首页的「Create application」走的是 Workers 流程。下面的方案 A / B 仅在改用 Pages 或 Netlify 时参考。

## 方案 A：Cloudflare Pages（备选）

1. 代码已推送到 GitHub：`https://github.com/Munipower/unipower-logistics`（公开仓库，`main` 分支；`.gitignore` 已排除 `node_modules`、`dist`、`.accio`、`cdn-assets`）。
2. Cloudflare Dashboard → 添加站点 `unipowerlogix.org`（免费的 DNS 托管），Cloudflare 会给两个 nameserver。
3. 到 Namecheap → Domain List → Manage → Nameservers → 改成 Cloudflare 给的那两个，保存。等待生效（通常几分钟到几小时）。
4. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，选仓库。
   - Framework preset：`None`
   - Build command：`npm run build`
   - Build output directory：`dist`
   - Node 版本：20 或更高
5. 项目 → **Custom domains** → 添加 `unipowerlogix.org`；再加 `www.unipowerlogix.org`。
6. 做一条跳转规则：`www.unipowerlogix.org/*` → `https://unipowerlogix.org/$1`（301）。canonical 统一指向不带 www 的地址。
7. 等证书签发，用 `https://unipowerlogix.org` 验证。

## 方案 B：Netlify（不想迁移 NS 时）

1. Netlify → Add new site → Import from Git，选同一仓库。
2. Build command `npm run build`，Publish directory `dist`。
3. Domain settings 添加 `unipowerlogix.org`，按页面提示添加 DNS 记录（平台会给出当前应填的 A / CNAME 值）。
4. 到 Namecheap DNS 删除原来的 `@` A 记录（`104.207.79.168`），加入 Netlify 给的记录；`www` 加 CNAME。
5. Pages / Netlify 不会读 `wrangler.jsonc`，改走这两个平台时需要在 `public/` 放一个 `_redirects`（`/* /index.html 200`）。

> 要保留现有的 www 跳转逻辑，记得在 Netlify 里把主域名设为 `unipowerlogix.org`。

## 为什么不用 GitHub Pages

GitHub 的 Additional Products 条款写明 GitHub Pages 不允许用于运营商业站点；另外 GitHub Pages 没有服务端重写，SPA 深链接会返回 404。GitHub 只用来放代码。

## 上线后检查

- [ ] `https://unipowerlogix.org/` 正常打开，控制台无报错
- [ ] 深链接直达：`/services/sea-freight`、`/network`、`/quote` 刷新后仍正常
- [ ] `https://unipowerlogix.org/robots.txt` 与 `/sitemap.xml` 可访问
- [ ] 图片与字体全部 200
- [ ] `www` 301 跳到非 `www`
- [ ] 查看页面源代码，能看到 Organization / WebSite JSON-LD

## 接下来做 Google 推广

### 1. Search Console
1. https://search.google.com/search-console → 添加资源 → **域名** 类型的资源，填 `unipowerlogix.org`。
2. 按提示在 DNS 加一条 TXT 记录完成验证（验证的是整个域名，`www` 也覆盖）。
3. 验证通过后 → 站点地图 → 提交 `sitemap.xml`。
4. 过几天看「网页」报告，确认 16 条 URL 已被发现。

### 2. GA4
1. 建 GA4 资源，拿到 Measurement ID（`G-XXXXXXX`）。
2. 目前站上没有埋点。可以下一步接上，用来统计：询价表单提交、WhatsApp 点击、注册按钮点击这三类转化。

### 3. Google Ads
1. 建账号 → 填账单 → 完成广告主验证。
2. 转化目标先选「网站转化」并关联 GA4 的事件。
3. 广告系列先按服务分：海运 DDP、中欧班列、空运、FBA 头程、敏感货；再用目的国词做长尾。
4. 加否定关键词（招聘、免费、代理、价格表这些）。
5. 面向欧洲的流量需要 Consent Mode v2 与 Cookie 同意弹窗。

## 仍待做

- [ ] 预渲染：目前首屏 HTML 是空壳，内容由 JS 渲染。Google 能执行 JS，但 Bing / 百度 / AI 搜索爬虫多数不执行，预渲染后每条路由都能输出完整 HTML，收录会更稳。
- [ ] GA4 埋点与转化事件
- [ ] Consent Mode v2 / Cookie 同意（主打欧洲时需要）
