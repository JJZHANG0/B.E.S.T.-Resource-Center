# B.E.S.T 项目资料工作台

工作台收录九个培训项目。康莱德创新挑战赛已接入 18 页 STEMHUB 中文互动演示，其余项目的入口显示资料筹备状态。

## 直接演示

双击 **dist/index.html** 打开工作台，选择康莱德卡片，输入区分大小写的访问密码即可开始演示。每一页右上角的「工作台」均可返回项目列表。当前标签页内刷新课件会保留访问状态，返回工作台后再次进入需重新验证。未验证的课件页链接会先打开密码框，通过后继续到指定页。

复制给另一台电脑时，请带上整个 `dist` 目录。脚本、字体、缩略图、照片和封面动画都保存在本地。桌面演示按 16:9 画幅缩放，手机可在单页内上下阅读，再左右轻扫翻页。

## 接入培训资料

九个项目的名称、排序、开放状态和目标课件在 `src/workbench/projects.ts` 中配置。接入新的本地网页课件时，将其完整目录放进 `public/`，把对应项目设为 `status: 'ready'`，并指定 `presentation: { kind: 'url', href: './资料目录/index.html' }`。链接也可以指向已托管的培训资料。设置 `accessDigest` 可启用该项目入口的口令弹窗，值为区分大小写的密码按 UTF-8 编码后的 SHA-256 十六进制摘要。此校验在浏览器内完成，离线课件以普通静态文件分发。

## 康莱德演示快捷键

| 操作 | 按键 |
| --- | --- |
| 向后翻页 | →、空格、PageDown |
| 向前翻页 | ←、PageUp |
| 跳转首尾 | Home、End |
| 进入或退出全屏 | F |
| 总览 18 页缩略图，点击跳转 | O |
| 查看本页中文讲师备注 | N |
| 关闭当前面板或退出全屏 | Esc |

滚轮的连续滚动按一次翻页处理。键盘焦点位于页内按钮时，空格用于激活按钮。底栏提供常用控制。浏览器地址的 `#slide-17` 可直接定位到第 17 页。备注显示在当前屏幕，投影镜像时观众也能看见。第 16 页的内部检查表在浏览器允许时保存在该设备的本地存储中。

## 开发与构建

安装 Node.js 22.12 或更新的 LTS 版本，在项目根目录运行以下命令。

```sh
npm install
npm run dev
```

打开终端显示的本机地址进行编辑预览。生成静态交付包并测试托管效果时运行以下命令。

```sh
npm run build
npm run preview
```

构建会进行 TypeScript 检查，并将可直接打开的 HTML、CSS、脚本和媒体输出到 `dist/`。构建命令也会复制 `SOURCES.md`，方便随课件分发摄影署名和资料出处。项目使用相对路径，支持部署在域名子目录。

## 编辑内容、图像与演讲备注

| 页码 | 正文与交互 |
| --- | --- |
| 01、18 | `src/slides/Bookends.tsx` |
| 02–08 | `src/slides/Challenge.tsx`，题目、赛程和赛道数据在 `src/slides/challengeData.ts` |
| 09–16 | `src/slides/Submission.tsx`，第 14 页奖项名单与说明在 `src/data/awards.ts`，规则与检查表在 `src/data/submission.ts` |
| 17 | `src/slides/Achievements.tsx`，按赛季切换查看 STEMHUB 团队成绩 |

- 第 1 页的地球每 42 秒自转一周。球面渲染脚本和三层贴图在 **artwork/earth/**，循环影片与静帧在 **public/assets/earth/**。浏览器设置为减少动态效果时使用静帧。
- 第 11 页的网站案例在 `src/slides/WebsiteShowcase.tsx` 中配置，预览图保存在 `public/assets/showcases/`。选择任一团队可查看项目并打开对应原站。
- 在 **src/data/slides.ts** 修改目录标题、中文备注、章节名与各章起始页。
- 在 **src/styles/** 中修改同名章节样式。`base.css` 管理字体、演示控制和响应布局，`bookends.css` 管理封面和结尾。
- 将新图片放入 **public/assets/images/**，在对应页面使用 `./assets/images/文件名`，同步修改替代文本、图注与 `SOURCES.md`。
- **public/assets/previews/** 保存每页实际浏览器画面的 16:9 缩略图，以两位页码命名。更新版式后，在桌面端关闭备注和总览，截取该页完整画面，缩为 480 × 270 的 WebP，替换对应文件再构建。

## 添加页面

1. 在对应章节文件中创建独立的 React 页面组件，把它插入该章节的页面列表。最后一页仍由 Finale 渲染。
2. 在 `src/data/slides.ts` 的同一位置插入英文标题、中文标题和备注。调整后续章节的起始页。
3. 核对 `src/App.tsx` 中 Slide 的分派区间，以及各章节组件将页码换算为数组下标的起点。若新增沉浸式页面，同步调整深色界面条件。
4. 给新页面添加缩略图，顺移后续缩略图编号，运行构建。依次检查总览跳转、页码、键盘翻页和手机布局。总页数、进度条与备注面板由页面数据生成。

## 部署

- **GitHub Pages** 使用 `gh-pages` 分支的根目录提供静态文件。[打开项目工作台](https://jjzhang0.github.io/B.E.S.T.-Resource-Center/)

更新课件后运行 `npm run build`，将源码与新的 `dist/` 一起提交并推送到 `main`，再运行 `git subtree push --prefix=dist origin gh-pages` 发布这次构建。
- **Vercel**：导入此项目仓库，框架选 Vite，安装命令使用 `npm ci`，构建命令使用 `npm run build`，输出目录填 `dist`。
- **Netlify**：直接上传完整 `dist/` 目录，或连接仓库，使用相同的构建命令与输出目录。

部署配置可对照官方说明。[GitHub Pages 发布来源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Vercel 的 Vite 支持](https://vercel.com/docs/frameworks/frontend/vite) · [Vite 静态部署](https://vite.dev/guide/static-deploy.html)

## 资料与验证

赛事指南、官方日历、历史成绩的资料范围、摄影署名及许可均记录在 **SOURCES.md**。构建版已在桌面 Chrome 中按文件方式断网测试，覆盖 1920×1080、1600×900、1440×900、1366×768、1280×720、1024×768 及 390×844 的手机视口。真实设备的浏览器全屏能力取决于平台。
