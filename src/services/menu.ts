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
    { path: '/', icon: 'HomeOutlined' },
    { path: '/docs', icon: 'FileTextOutlined' },
    {
      path: '/system',
      icon: 'SettingOutlined',
      children: [{ path: '/system/manage', icon: 'TeamOutlined' }],
    },
    { path: '/error-pages', icon: 'WarningOutlined' },
    { path: '/system-manage', icon: 'TeamOutlined' },
    { path: '/detail', icon: 'FileTextOutlined' },
    { path: '/about', icon: 'InfoCircleOutlined' },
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
