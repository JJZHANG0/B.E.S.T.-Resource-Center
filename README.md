<p align="center">
  <a href="https://jjzhang0.github.io/B.E.S.T.-Resource-Center/"><img src="./docs/readme/cover.svg" width="100%" alt="STEMHUB · B.E.S.T Project Resource Library"></a>
</p>

<h1 align="center">B.E.S.T 项目资料工作台</h1>

<p align="center">学生可以在这里了解项目、查看作品案例，讲师可以直接打开课件投屏授课。</p>

<p align="center">
  <a href="https://jjzhang0.github.io/B.E.S.T.-Resource-Center/"><img src="./docs/readme/site.svg" alt="打开在线工作台"></a>
  <a href="#项目目录"><img src="./docs/readme/projects.svg" alt="浏览全部 9 个项目"></a>
  <a href="https://jjzhang0.github.io/B.E.S.T.-Resource-Center/#slide-01"><img src="./docs/readme/conrad.svg" alt="进入康莱德 18 页互动演示"></a>
</p>

## 年度项目计划

点击工作台页眉的[2027 年度计划](https://jjzhang0.github.io/B.E.S.T.-Resource-Center/#annual-2027)，输入访问密码即可演示。使用方向键翻页，按 M 打开目录，按 F 切换全屏。退出演示或刷新页面后需重新输入密码。

## AI-Makerathon · 2027 寒假营

17 页互动宣讲介绍科研训练与项目式学习，以及六个营地的专业内容和结营作品。本期重点招募全栈开发、智能穿戴、多模态无人机和具身机械臂，另设 HackMIT 智能体与无人驾驶主题。可按难度选择主题，或按营期比较地点。[进入寒假营演示][maker] · [选择主题][maker-tracks] · [查看营期][maker-dates]

## TC 美国青少年科技创新挑战赛

2026–2027 赛季课件从真实社区问题出发，介绍三个年龄组、两条参赛通道、官方时间线、技术作品与英文提交材料，再进入 STEMHUB 的 28 小时指导计划和师资目录。16 页互动课件配有赛事现场照片、作品示意和可切换的课堂练习。29 页 PowerPoint 版将分组选项和师资资料分别展开，适合离线投影。[打开互动课件][tc] · [下载 TC 培训 PowerPoint](./public/assets/tc/Technovation-2026-2027.pptx)

## 康莱德创新挑战赛

团队该选哪个赛道，怎样把想法做成产品，又该向评委提交什么？这套 18 页互动课件用学生作品和官方评审标准串起备赛过程。点击下方预览，输入项目访问密码，即可从对应页开始。

| [![五大创新赛道的互动选项](./public/assets/previews/06.webp)][tracks] | [![学生团队的产品网站展示](./public/assets/previews/11.webp)][websites] | [![官方评审标准与评分权重](./public/assets/previews/13.webp)][judging] |
| :---: | :---: | :---: |
| [第 6 页 · 五大创新赛道][tracks] | [第 11 页 · 产品网站案例][websites] | [第 13 页 · 官方评审标准][judging] |

**线下授课**也可以使用完整演示。下载静态包，解压后双击包内的 `index.html`。地球动画、图片和课件都在包内，打开团队原站或赛事官网时需要联网。[下载离线演示 ZIP][offline]

<details>
<summary><strong>演示快捷键与讲师备注</strong></summary>

| 操作 | 快捷键 |
| --- | --- |
| 上一页 | <kbd>←</kbd> 或 <kbd>PageUp</kbd> |
| 下一页 | <kbd>→</kbd>、<kbd>Space</kbd> 或 <kbd>PageDown</kbd> |
| 首页 / 封底 | <kbd>Home</kbd> / <kbd>End</kbd> |
| 打开页面总览，选择任一页 | <kbd>O</kbd> |
| 查看本页讲师备注 | <kbd>N</kbd> |
| 切换全屏 | <kbd>F</kbd> |
| 关闭面板或退出全屏 | <kbd>Esc</kbd> |

桌面演示采用 16:9 画幅，也可用滚轮翻页。手机上可上下阅读、左右轻扫翻页。焦点在按钮上时，空格会激活按钮。讲师备注显示在当前屏幕，镜像投影时观众也能看到。

课件直链保留页码。在当前标签页刷新可继续演示，点击右上角「工作台」返回项目列表，再次进入时需重新输入密码。第 16 页的团队评审勾选情况会在浏览器允许时保存在当前设备上。

</details>

## 项目目录

| 方向 | 项目 | 开放情况 |
| --- | --- | --- |
| 创新创业 | 康莱德创新挑战赛 | [进入培训演示][conrad] |
| 商业实践与案例 | BPA 美国商业全能挑战赛<br>BPC 哈佛青年商业案例挑战赛 | 资料筹备中 |
| 科技创新 | TC 美国青少年科技创新挑战赛 | [进入培训演示][tc] |
| 创业挑战 | DC 钻石挑战赛 | 资料筹备中 |
| 学术研究与工程 | CTB 全国青年研究创新论坛<br>PRIME 一对一工程定制科研课题 | 资料筹备中 |
| 公益传播 | iHOSA 公益传媒研习 | 资料筹备中 |
| 创客营地 | 创客马拉松寒暑假学术营地 | [进入寒假营演示][maker] |

## 本地运行

在项目根目录使用 Node.js 22.12 或更高的 LTS 版本安装依赖，启动开发预览。

```sh
npm ci
npm run dev
```

打开终端给出的地址即可预览。运行 `npm run build` 会先检查 TypeScript，再生成可离线打开的 `dist/`，并复制资料来源和署名文件。运行 `npm run preview` 可在本机按静态站点方式检查构建结果。

## 维护与发布

<details>
<summary><strong>更新加密的年度计划</strong></summary>

请把原始单文件 HTML 保存在仓库外。在项目根目录用 macOS 的 zsh 执行以下命令，按提示输入密码。

```sh
read -rs 'plan_password?输入年度计划密码 ' && printf '%s\n' "$plan_password" | node scripts/pack-annual-plan.mjs "/完整路径/年度计划.html"
unset plan_password
npm run build
```

打包脚本会压缩原文件，使用随机盐、PBKDF2-SHA256 和 AES-256-GCM 生成 `public/assets/annual/plan-2027.js`。仅发布加密的演示文件及构建产物，勿将密码或原稿提交到 Git。该文件会在用户提交密码时加载。浏览器在内存中解密，离线包请保留完整目录并使用支持 Web Crypto 和 DecompressionStream 的现代浏览器。

静态站点无法限制离线猜测。请使用独立的长密码，需要限制到个人账号的资料应放在有服务端身份验证和授权的站点。更新密码不会撤回已下载的历史版本。

</details>

<details>
<summary><strong>接入下一个项目的培训资料</strong></summary>

项目卡片的名称、顺序和开放状态由[项目配置](./src/workbench/projects.ts)管理。将新课件的完整目录放入 `public/`，把对应项目设为 `status: 'ready'`，并将 `presentation` 设为 `{ kind: 'url', href: './资料目录/index.html' }`。已托管的课件也可以直接填写网址。

需要访问密码时，填写 `accessDigest`，其值为密码按 UTF-8 编码后的 SHA-256 十六进制摘要。密码区分大小写。校验在浏览器内完成，公开仓库中的静态课件文件可以直接读取。

</details>

<details>
<summary><strong>编辑康莱德课件、备注与缩略图</strong></summary>

| 内容 | 编辑位置 |
| --- | --- |
| 封面、封底和自转地球 | [首尾页组件](./src/slides/Bookends.tsx) · [地球渲染脚本与贴图](./artwork/earth/) · [本地动画与静帧](./public/assets/earth/) |
| 第 2–8 页的赛事介绍、赛道与团队 | [页面组件](./src/slides/Challenge.tsx) · [赛道与赛程数据](./src/slides/challengeData.ts) |
| 第 9–16 页的提交材料、评审和指导计划 | [页面组件](./src/slides/Submission.tsx) · [提交与评审数据](./src/data/submission.ts) · [奖项说明](./src/data/awards.ts) |
| 第 11 页的团队产品网站 | [案例配置](./src/slides/WebsiteShowcase.tsx) · [网站预览图](./public/assets/showcases/) |
| 第 17 页的历年累计成果 | [赛季记录与榜单](./src/slides/Achievements.tsx) |
| 目录、章节和讲师备注 | [页面数据](./src/data/slides.ts) |

新增页面时，先创建页面组件，再在页面数据中插入标题与备注，核对[页面分派](./src/App.tsx)和章节起始页。各页的桌面缩略图使用 480 × 270 的 WebP 文件，按两位页码存放在[缩略图目录](./public/assets/previews/)。调整页面顺序后同步更新缩略图，检查总览跳转、键盘翻页和手机布局。

字体、演示控件及各章版式在[样式目录](./src/styles/)中维护。新增图片时，请一并更新替代文本与[素材来源](./SOURCES.md)。封面的地球每 42 秒自转一周，开启减少动态效果时显示静帧。

</details>

<details>
<summary><strong>发布到 GitHub Pages 或其他静态主机</strong></summary>

`main` 保存源码和离线包，GitHub Pages 从 `gh-pages` 分支根目录发布。更新课件后，运行 `npm run build`，将源码与新的 `dist/` 一起提交到 `main`，再运行以下命令。

```sh
git push origin main
git subtree push --prefix=dist origin gh-pages
```

Vercel 可使用 Vite 预设、`npm ci` 安装依赖、`npm run build` 构建，并将 `dist` 设为输出目录。Netlify 也可直接上传完整的 `dist/`。[GitHub Pages 发布说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Vite 静态部署说明](https://vite.dev/guide/static-deploy.html) · [Vercel 的 Vite 支持](https://vercel.com/docs/frameworks/frontend/vite)

</details>

赛事指南、赛历、成绩统计口径，以及照片、地球贴图和字体的署名与许可，见[资料与素材来源](./SOURCES.md)。

[maker]: https://jjzhang0.github.io/B.E.S.T.-Resource-Center/#maker-01
[maker-tracks]: https://jjzhang0.github.io/B.E.S.T.-Resource-Center/#maker-03
[maker-dates]: https://jjzhang0.github.io/B.E.S.T.-Resource-Center/#maker-16
[tc]: https://jjzhang0.github.io/B.E.S.T.-Resource-Center/#tc-01
[conrad]: https://jjzhang0.github.io/B.E.S.T.-Resource-Center/#slide-01
[tracks]: https://jjzhang0.github.io/B.E.S.T.-Resource-Center/#slide-06
[websites]: https://jjzhang0.github.io/B.E.S.T.-Resource-Center/#slide-11
[judging]: https://jjzhang0.github.io/B.E.S.T.-Resource-Center/#slide-13
[offline]: https://github.com/JJZHANG0/B.E.S.T.-Resource-Center/archive/refs/heads/gh-pages.zip
