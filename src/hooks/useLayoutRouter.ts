import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTabStore, getAddTabOptionsFromLocation } from '@/stores/tabStore'
import { useMenuStore } from '@/stores/menuStore'
import { getAccessiblePaths } from '@/types/menu'

/** 负责：根据 URL 登记 tab、点击 tab 时同步 URL、无 tab 时回首页；后端有菜单时仅允许访问后端返回的 path */
export function useLayoutRouter() {
  const location = useLocation()
  const navigate = useNavigate()
  const { tabs, addTab } = useTabStore()
  const backendItems = useMenuStore((s) => s.items)

  const pathname = location.pathname || '/'
  const search = location.search || ''

  // 后端菜单存在时：当前 path 不在可访问列表中则重定向到首页
  useEffect(() => {
    if (!backendItems?.length || pathname === '/') return
    const allowed = getAccessiblePaths(backendItems)
    if (!allowed.has(pathname)) navigate('/', { replace: true })
  }, [backendItems, pathname, navigate])

  // URL 变化时登记 tab；带 search 时用 path 作 key，与多开一致，避免重复 tab
  useEffect(() => {
    if (pathname === '/') return
    addTab(
      getAddTabOptionsFromLocation(pathname, search, {
        isMulti: search.length > 0,
      })
    )
  }, [pathname, search, addTab])

  // 无 tab 时回首页
  useEffect(() => {
    if (tabs.length === 0 && pathname !== '/') navigate('/', { replace: true })
  }, [tabs.length, pathname, navigate])

  const handleMenuClick = (key: string) => {
    if (key !== '/') addTab(getAddTabOptionsFromLocation(key, ''))
    navigate(key)
  }

  return { handleMenuClick }
}
