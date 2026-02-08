import type { BackendMenuItem } from '@/types/menu'

/**
 * 从后端拉取菜单。实际项目替换为真实 API，例如：
 *   const res = await fetch('/api/menu')
 *   const data = await res.json()
 *   return data as BackendMenuItem[]
 * 返回的 path 列表即为当前用户可访问的页面；未在列表中的 path 应做无权限跳转。
 */
export async function fetchMenuFromBackend(): Promise<BackendMenuItem[]> {
  const mock: BackendMenuItem[] = [
    { path: '/', titleKey: 'menu.home', icon: 'HomeOutlined', order: 0 },
    { path: '/docs', titleKey: 'menu.docs', icon: 'FileTextOutlined', order: 1 },
    {
      path: '/system',
      titleKey: 'menu.system',
      icon: 'SettingOutlined',
      order: 2,
      children: [
        { path: '/system/manage', titleKey: 'menu.systemManageNested', icon: 'TeamOutlined', order: 1 },
      ],
    },
    { path: '/error-pages', titleKey: 'menu.errorPages', icon: 'WarningOutlined', order: 3 },
    { path: '/system-manage', titleKey: 'menu.systemManage', icon: 'TeamOutlined', order: 4 },
    { path: '/detail', titleKey: 'menu.detail', icon: 'FileTextOutlined', order: 5 },
    { path: '/about', titleKey: 'menu.about', icon: 'InfoCircleOutlined', order: 6 },
  ]
  await new Promise((r) => setTimeout(r, 100))
  return mock
}

/** 在 Layout 或入口调用：拉取菜单并写入 store，菜单与可访问页面由后端决定 */
export async function loadMenuFromBackend() {
  const { useMenuStore } = await import('@/stores/menuStore')
  const items = await fetchMenuFromBackend()
  useMenuStore.getState().setMenuItems(items)
}
