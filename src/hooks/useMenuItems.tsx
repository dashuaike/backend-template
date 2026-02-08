import { useTranslation } from 'react-i18next'
import type { MenuProps } from 'antd'
import {
  HomeOutlined,
  FileTextOutlined,
  SettingOutlined,
  WarningOutlined,
  TeamOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons'
import { useMenuStore } from '@/stores/menuStore'
import { routeMetaList } from '@/config/routeMeta'
import type { BackendMenuItem } from '@/types/menu'

const iconByName: Record<string, React.ReactNode> = {
  HomeOutlined: <HomeOutlined />,
  FileTextOutlined: <FileTextOutlined />,
  SettingOutlined: <SettingOutlined />,
  WarningOutlined: <WarningOutlined />,
  TeamOutlined: <TeamOutlined />,
  InfoCircleOutlined: <InfoCircleOutlined />,
}

function mapBackendItem(
  item: BackendMenuItem,
  t: (key: string) => string
): NonNullable<MenuProps['items']>[number] {
  const label = item.titleKey ? t(item.titleKey) : item.title ?? item.path
  const icon = item.icon ? iconByName[item.icon] : undefined
  const children = item.children?.length
    ? item.children
        .filter((c) => !c.hideInMenu)
        .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
        .map((c) => mapBackendItem(c, t))
    : undefined
  return {
    key: item.path,
    icon,
    label,
    ...(children?.length ? { children } : {}),
  }
}

function mapBackendToMenuItems(backend: BackendMenuItem[], t: (key: string) => string): MenuProps['items'] {
  const list = backend
    .filter((item) => !item.hideInMenu)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
  return list.map((item) => mapBackendItem(item, t))
}

/** path 对应图标（与目录推导的 path 一致，嵌套 path 可在此追加） */
const pathToIconName: Record<string, string> = {
  '/': 'HomeOutlined',
  '/docs': 'FileTextOutlined',
  '/system': 'SettingOutlined',
  '/system/manage': 'TeamOutlined',
  '/error-pages': 'WarningOutlined',
  '/system-manage': 'TeamOutlined',
  '/detail': 'FileTextOutlined',
  '/about': 'InfoCircleOutlined',
}

function mapRouteMetaToMenuItems(t: (key: string) => string): MenuProps['items'] {
  return routeMetaList
    .filter((e) => !e.meta.hideInMenu)
    .sort((a, b) => (a.meta.order ?? 99) - (b.meta.order ?? 99))
    .map((e) => ({
      key: e.path,
      icon: iconByName[pathToIconName[e.path] ?? ''] ?? undefined,
      label: t(e.meta.titleKey ?? 'menu.home'),
    }))
}

/** 菜单项：后端有数据用后端，否则用 routeMetaList */
export function useMenuItems(): MenuProps['items'] {
  const { t } = useTranslation()
  const backendItems = useMenuStore((s) => s.items)
  if (backendItems?.length) return mapBackendToMenuItems(backendItems, t)
  return mapRouteMetaToMenuItems(t)
}
