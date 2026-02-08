# React 后台管理模板

基于 **Zustand**、**React 19**、**Ant Design**、**i18n** 的后台管理模板，支持多语言与 Tab 页缓存（类 keep-alive）。

## 功能

- **侧栏菜单**：可折叠，点击跳转并自动加入 Tab
- **顶栏**：当前页标题、搜索/全屏/语言/主题/消息/用户下拉
- **Tab 栏**：多页签，可关闭，切换 Tab 不重新加载页面（缓存）
- **内容区**：按路由懒加载，已打开过的页面保持状态
- **多语言**：中文 / English，切换后 Ant Design 与文案同步

## 技术栈

- React 19
- Vite 6
- Ant Design 5
- Zustand（tabs / app / user）
- react-i18next + i18next
- react-router-dom 7
- TypeScript

## 使用

```bash
# 安装依赖
npm install

# 开发
npm run dev

# 构建
npm run build

# 预览构建结果
npm run preview
```

## 项目结构

```
src/
  components/Layout/   # 布局：侧栏、顶栏、Tab 栏、内容区
  config/routes.tsx    # 路由与菜单配置
  i18n/                # 多语言（zh / en）
  pages/               # 页面（Dashboard、文档、系统等）
  stores/              # Zustand：tabStore / appStore / userStore
  App.tsx
  main.tsx
```

## 页面缓存说明

通过「按 Tab 缓存」实现类 keep-alive：每个已打开 Tab 对应一个内容面板，仅通过 `display: none/block` 切换显示，不卸载组件，从而保留滚动位置、表单与内部状态。

## 新增页面

1. 在 `src/pages` 下新增页面组件
2. 在 `src/config/routes.tsx` 的 `routeConfig` 中增加一项（path、meta.titleKey、lazy）
3. 在 `src/components/Layout/index.tsx` 的 `routeModules` 与 `iconMap` 中增加 path 与图标
4. 在 `src/App.tsx` 的 `Routes` 中增加对应 `Route path="..." element={<Layout />} />`
5. 在 `src/i18n/locales/zh.json` 与 `en.json` 的 `menu` 下增加标题 key
