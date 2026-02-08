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
import { getMeta, routeMetaList } from '@/config/routeMeta'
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
  const meta = getMeta(item.path)
  const label = meta?.titleKey
    ? t(meta.titleKey)
    : item.titleKey
      ? t(item.titleKey)
      : item.title ?? item.path
  const icon = item.icon ? iconByName[item.icon] : undefined
  const children = item.children?.length
    ? item.children.filter((c) => !c.hideInMenu).map((c) => mapBackendItem(c, t))
    : undefined
  return {
    key: item.path,
    icon,
    label,
    ...(children?.length ? { children } : {}),
  }
}

function mapBackendToMenuItems(backend: BackendMenuItem[], t: (key: string) => string): MenuProps['items'] {
  return backend
    .filter((item) => !item.hideInMenu)
    .map((item) => mapBackendItem(item, t))
}

function mapRouteMetaToMenuItems(t: (key: string) => string): MenuProps['items'] {
  return routeMetaList
    .filter((e) => !e.meta.hideInMenu)
    .map((e) => ({
      key: e.path,
      label: t(e.meta.titleKey),
    }))
}

/** 菜单项：后端有数据用后端，否则用 routeMetaList */
export function useMenuItems(): MenuProps['items'] {
  const { t } = useTranslation()
  const backendItems = useMenuStore((s) => s.items)
  if (backendItems?.length) return mapBackendToMenuItems(backendItems, t)
  return mapRouteMetaToMenuItems(t)
}
