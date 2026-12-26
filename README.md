# Seuwinn's Little Universe

用 React、TypeScript、Vite 和 CSS 搭建的交互式绘本网站。首页在一屏内展示简介、主插画和四个星球入口。About、Research、Projects 和 Interests 各自有独立地址、插画和内容布局。

## 本地预览

需要 Node.js 22.12 或更新版本。在项目目录运行：

```sh
npm install
npm run dev
```

打开终端显示的 Local 地址，默认是 `http://localhost:5173/`。

## 目录

- `src/App.tsx` 包含首页文案和星球入口。
- `src/PlanetChapter.tsx` 实现四个星球页面。`src/chapters.css` 管理内页布局。
- `src/planets.ts` 包含四颗星球的英文内容。
- `src/artwork.tsx` 定义透明插画图集内的图层坐标。各星球和人物由独立元素渲染。
- `src/SkyDrawings.tsx` 绘制背景星座。
- `src/styles.css` 管理桌面构图、移动端布局和交互动效。
- `public/assets/` 存放背景纸纹、透明插画图集和独立月球图层。`references/` 保留概念图和人物设定。

## 生产构建

运行 `npm run build` 执行 TypeScript 检查并生成静态目录 `dist/`。首页和四个内页各有独立的 HTML 入口。运行 `npm run preview` 可在本地查看该构建。部署到 Vercel 时使用相同构建命令和输出目录，配置见 `vercel.json`。
