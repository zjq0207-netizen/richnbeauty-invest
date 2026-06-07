# 🐽🐽跑步向💰进

个人投资仪表盘，使用 Next.js + TypeScript + Tailwind CSS + Recharts 构建。第一版使用 mock 持仓数据，预留免费价格接口查询，接口不可用时自动回退到 mock 价格。

## 本地启动

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。

`npm run dev` 会先自动清理 `.next`，再启动 Next.js 开发服务。这样可以避免开发服务和构建产物混在同一个 `.next` 目录里，导致 CSS 资源 500、页面退回裸 HTML。

临时需要更快热更新时可以使用：

```bash
npm run dev:fast
```

只建议在确认 `.next` 没有损坏时使用。

## 渲染稳定性与质量门禁

本项目提供一键渲染验证：

```bash
npm run verify
```

它会自动完成：

- 清理 `.next` 并执行生产构建
- 启动临时 `next start` 服务
- 检查 `/`、`/holdings`、`/holdings?category=GOLD`、`/analytics`、`/advice`
- 校验页面 HTML 中存在 stylesheet
- 校验 CSS 资源返回 200，且不是 Next 错误页
- 使用本机 Chrome headless 生成桌面和移动端截图烟测

截图产物位于 `.next/verify-artifacts/`。如果页面出现裸 HTML、CSS 404/500、关键页面文案缺失，`npm run verify` 会失败并输出原因。

如果浏览器没装在默认位置，可以设置：

```bash
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run verify
```

## 修改 Mock 持仓数据

- 资产基础信息：`src/data/mockAssets.ts`
- 持仓数量、成本、现价：`src/data/mockHoldings.ts`
- 汇率：`src/data/mockExchangeRates.ts`

新增资产时，先在 `mockAssets.ts` 增加资产，再在 `mockHoldings.ts` 使用对应的 `assetId` 增加持仓。

## 价格接口与 Fallback

价格服务在 `src/services/priceService.ts`。

默认使用 mock fallback，避免构建或页面访问被免费行情接口影响。如需尝试实时查询，复制 `.env.example` 为 `.env.local`，并设置：

```bash
NEXT_PUBLIC_ENABLE_REALTIME_PRICES=true
```

当前预留 Stooq 免费数据源逻辑，美股和港股会优先尝试查询；A股、积存金和其他资产第一版使用 mock fallback。任何接口失败都会回退到 mock 价格，页面不会崩溃。

## 部署到云端

项目已经包含两套部署配置：

- `render.yaml`：用于 Render + GitHub Blueprint 部署。
- `vercel.json`：用于 Vercel + GitHub 部署。

推荐先用 Render + GitHub：适合后续扩展数据库、每日快照任务、交易记录上传、后台 API 和云服务器迁移。Vercel 也可以部署当前网站，但未来如果要做长期定时任务和更完整的后端，Render 或云服务器会更顺手。

### 方案一：Render + GitHub

1. 在 GitHub 创建一个仓库，例如 `richnbeauty-invest`。
2. 在本地项目中添加远程仓库并推送：

```bash
git remote add origin git@github.com:<你的用户名>/richnbeauty-invest.git
git add .
git commit -m "Initial richnbeauty investment dashboard"
git push -u origin main
```

3. 打开 Render，选择 New -> Blueprint。
4. 连接 GitHub 仓库。
5. Render 会读取 `render.yaml`：
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run start`
   - Node Version: `22.16.0`
6. 部署完成后会得到类似：

```text
https://richnbeauty-invest.onrender.com
```

### 方案二：Vercel + GitHub

1. 将项目推送到 GitHub。
2. 在 Vercel 新建项目并导入仓库。
3. Framework Preset 选择 Next.js。
4. Build Command 使用 `npm run build`。
5. Output Directory 保持默认。
6. 如需实时价格，添加环境变量 `NEXT_PUBLIC_ENABLE_REALTIME_PRICES=true`。

部署完成后可以使用类似：

```text
https://richnbeauty-invest.vercel.app
```

### 未来迁移到云服务器

当前项目是标准 Next.js 应用，可以迁移到云服务器。基础流程：

```bash
npm install
npm run build
npm run start
```

云服务器上建议使用 Nginx 做反向代理，把公网域名转发到 Next.js 服务端口。后续如果增加数据库、每日收盘快照、交易流水上传、买卖点记录和收益分析，可以继续在同一个 Next.js 项目中扩展 API 路由和后台任务，或拆分为独立后端服务。

## richnbeauty 域名规划

可选访问域名：

- `richnbeauty-invest.vercel.app`
- `richnbeauty-portfolio.vercel.app`
- `invest.richnbeauty.com`

如果使用 `invest.richnbeauty.com`，在 Vercel 项目 Settings -> Domains 添加该域名，然后到域名服务商处配置 CNAME 指向 Vercel 提供的目标地址。

如果使用 Render，也可以把 `invest.richnbeauty.com` 绑定到 Render 服务的 Custom Domain，然后按 Render 提示在域名服务商处配置 DNS。

## 页面

- `/`：持仓总览 Dashboard
- `/holdings`：持仓明细 Holdings
- `/analytics`：资产分析 Analytics
- `/advice`：投资建议 Advice

## 构建检查

```bash
npm run build
```

`npm run build` 也会先清理 `.next`。部署前建议同时运行：

```bash
npm run build
npm run verify
```
