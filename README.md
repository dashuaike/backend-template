# React 后台管理模板

基于 **Zustand**、**React 19**、**Ant Design**、**i18n** 的后台管理模板，支持多语言与 Tab 页缓存（react-activation）。

## 功能

- **侧栏菜单**：可折叠，后端或前端配置，点击跳转并自动加入 Tab
- **顶栏**：当前页标题、搜索/全屏/语言/主题/消息/用户下拉
- **Tab 栏**：多页签，可关闭，切换 Tab 不重新加载页面（缓存）
- **内容区**：按路由懒加载，已打开过的页面保持状态
- **多语言**：中文 / English，切换后 Ant Design 与文案同步

## 技术栈

- React 19、Vite 6、TypeScript
- Ant Design 5、react-router-dom 7
- Zustand（tabStore / appStore / menuStore / userStore）
- react-i18next + i18next、react-activation

## 使用

```bash
npm install
npm run dev    # 开发
npm run build  # 构建
npm run preview # 预览构建结果
```

## 项目结构

```
src/
  components/   # Layout、TabBar、MultiOpenLink
  config/       # routeMeta.ts（路由 meta 与列表）、config.example.ts（页面 config 模板）
  hooks/        # useMenuItems、useLayoutRouter
  i18n/         # 多语言（zh / en）
  pages/        # 页面目录，每页可有 index.tsx + config.ts
  router.tsx    # 根据 routeMetaList 自动注册路由
  services/     # menu（后端菜单 mock）
  stores/       # tabStore、appStore、menuStore、userStore
  types/        # menu（BackendMenuItem 等）
  main.tsx
```

## 路由与菜单

- **路由**：扫描 `pages/**/index.tsx` 与 `pages/**/config.ts`，path 由目录名推导（如 `System/Manage` → `/system/manage`），meta 来自同目录 `config.ts` 的默认导出（`titleKey`、`hideInMenu`）。
- **仅 config 无 index**：该目录只作菜单分组，对应路由只渲染 `<Outlet />`（内容区为 Layout 占位）。
- **菜单**：有后端数据时用后端菜单，否则用 `routeMetaList`；文案优先用前端 config 的 `titleKey`。

## 新增页面

1. 在 `src/pages` 下新建目录，如 `YourPage/`。
2. 添加 `index.tsx`（页面组件）和可选 `config.ts`（默认导出 `{ titleKey: 'menu.xxx' } satisfies RouteMeta`）。
3. 在 `src/i18n/locales/zh.json` 与 `en.json` 的 `menu` 下增加对应 key。
4. 可选：复制 `src/config/config.example.ts` 到页面目录并改名为 `config.ts` 作为起点。

## 页面缓存

通过 react-activation 的 `KeepAlive` 与 Tab 的 `cacheKey={path}` 实现：已打开 Tab 对应的组件不卸载，切换 Tab 时保留状态。
