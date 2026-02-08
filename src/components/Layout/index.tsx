import { useEffect, useState } from 'react'
import { useLocation, Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AliveScope, KeepAlive } from 'react-activation'
import { Layout as AntLayout, Menu, Dropdown, Space, Avatar } from 'antd'
import type { MenuProps } from 'antd'
import {
  SearchOutlined,
  FullscreenOutlined,
  GlobalOutlined,
  BulbOutlined,
  BellOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { useAppStore } from '@/stores/appStore'
import { useTabStore } from '@/stores/tabStore'
import { useUserStore } from '@/stores/userStore'
import { useMenuItems } from '@/hooks/useMenuItems'
import { useLayoutRouter } from '@/hooks/useLayoutRouter'
import { loadMenuFromBackend } from '@/services/menu'
import TabBar from '@/components/TabBar'
import './index.scss'

export default function Layout() {
  const { t, i18n } = useTranslation()
  const { sidebarCollapsed } = useAppStore()
  const { tabs, activeKey } = useTabStore()
  const user = useUserStore((s) => s.name)
  const menuItems = useMenuItems()
  const { handleMenuClick } = useLayoutRouter()

  useEffect(() => {
    loadMenuFromBackend()
  }, [])

  const { pathname, search } = useLocation()
  const path = (pathname || '/') + (search || '')
  const isHome = pathname === '/'

  const pathnameToOpenKeys = (p: string) => {
    const parts = (p || '/').split('/').filter(Boolean)
    return parts.slice(0, -1).map((_, i) => '/' + parts.slice(0, i + 1).join('/'))
  }
  const [openKeys, setOpenKeys] = useState<string[]>(() => pathnameToOpenKeys(pathname))
  useEffect(() => {
    const fromPath = pathnameToOpenKeys(pathname)
    setOpenKeys((prev) => {
      const next = new Set(prev)
      fromPath.forEach((k) => next.add(k))
      return Array.from(next)
    })
  }, [pathname])
  const activeTab = tabs.find((t) => t.key === activeKey)
  const currentTitle = isHome
    ? t('menu.home')
    : activeTab
      ? activeTab.queryLabel
        ? `${t(activeTab.titleKey)} (${activeTab.queryLabel})`
        : t(activeTab.titleKey)
      : t('menu.home')

  const langMenuItems: MenuProps['items'] = [
    { key: 'zh', label: '中文', onClick: () => i18n.changeLanguage('zh') },
    { key: 'en', label: 'English', onClick: () => i18n.changeLanguage('en') },
  ]
  const userMenuItems: MenuProps['items'] = [
    { key: 'profile', icon: <UserOutlined />, label: t('header.profile') },
    { key: 'logout', icon: <UserOutlined />, label: t('header.logout') },
  ]

  return (
    <AntLayout className="app-layout">
      <AntLayout.Sider
        theme="light"
        collapsed={sidebarCollapsed}
        width={220}
      >
        <div className="logo">管理系统</div>
        <Menu
          selectedKeys={[pathname]}
          openKeys={openKeys}
          onOpenChange={setOpenKeys}
          mode="inline"
          items={menuItems}
          onClick={({ key }) => handleMenuClick(String(key))}
          style={{ borderRight: 0 }}
        />
      </AntLayout.Sider>
      <AntLayout>
        <AntLayout.Header className="header">
          <span className="page-title">{currentTitle}</span>
          <Space size="middle">
            <span className="icon-btn" title={t('header.search')}><SearchOutlined /></span>
            <span className="icon-btn" title={t('header.fullscreen')}><FullscreenOutlined /></span>
            <Dropdown menu={{ items: langMenuItems }} placement="bottomRight">
              <span className="icon-btn" title={t('header.language')}><GlobalOutlined /></span>
            </Dropdown>
            <span className="icon-btn" title={t('header.theme')}><BulbOutlined /></span>
            <span className="icon-btn" title={t('header.messages')}><BellOutlined /></span>
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <Space className="user">
                <Avatar size="small" icon={<UserOutlined />} />
                <span>{user}</span>
              </Space>
            </Dropdown>
          </Space>
        </AntLayout.Header>

        {tabs.length > 0 && <TabBar />}

        <AntLayout.Content className="content">
          <AliveScope>
            {isHome ? (
              <Outlet />
            ) : (
              <KeepAlive cacheKey={path} autoFreeze={false}>
                <Outlet />
              </KeepAlive>
            )}
          </AliveScope>
        </AntLayout.Content>
      </AntLayout>
    </AntLayout>
  )
}
