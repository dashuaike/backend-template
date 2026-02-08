/**
 * config.ts 模板（页面级配置）
 *
 * 放在页面目录下与 index.tsx 同级，例如：src/pages/YourPage/config.ts
 * 默认导出 RouteMeta 供路由/菜单使用；可同时导出其他配置。
 * 父页面可不写 index.tsx，仅写 config.ts 作为分组目录，对应路由只渲染 Layout 占位。
 *
 * 路径规则：YourPage -> /your-page，System/Manage -> /system/manage
 * 首页：Dashboard | Home | Index -> /
 */

import type { RouteMeta } from '@/config/routeMeta'

export default {
  titleKey: 'menu.yourPage',
  /** 可选：为 true 时不在侧栏菜单显示 */
  // hideInMenu: true,
} satisfies RouteMeta
