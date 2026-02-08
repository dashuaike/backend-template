/**
 * 路由从目录自动注册：扫描 pages 下所有 index.tsx，path 由目录名推导，meta 来自同目录 route.config.ts（可选）。
 * store、菜单只依赖 getMeta 与 routeMetaList；pathToFolder 供 router 懒加载用。
 */

export interface RouteMeta {
  titleKey: string
  hideInMenu?: boolean
  order?: number
}

export interface RouteMetaEntry {
  path: string
  folderPath: string
  meta: RouteMeta
}

const INDEX_FOLDERS = new Set(['Dashboard', 'Home', 'Index'])

function pascalToKebab(s: string): string {
  return s.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
}

/** path 转 menu key：/system-manage -> systemManage，/system/manage -> system.manage */
function pathToMenuKey(path: string): string {
  if (path === '/') return 'home'
  return path
    .slice(1)
    .split('/')
    .map((seg) =>
      seg.split('-').map((p, i) => (i === 0 ? p : p[0].toUpperCase() + p.slice(1))).join('')
    )
    .join('.')
}

/** 从 glob key 抽出相对 pages 的文件夹路径，如 Docs 或 System/Manage */
function getFolderPathFromKey(key: string): string {
  const normalized = key.replace(/\\/g, '/')
  const match = normalized.match(/[/]pages[/](.+)[/]index\.tsx$/)
  return match ? match[1].trim() : ''
}

/** 从文件夹路径推导路由 path：Dashboard -> /，System/Manage -> /system/manage */
function folderPathToRoutePath(folderPath: string): string {
  const segments = folderPath.split(/[/\\]/).filter(Boolean)
  if (segments.length === 0) return '/'
  if (segments.length === 1 && INDEX_FOLDERS.has(segments[0])) return '/'
  return '/' + segments.map(pascalToKebab).join('/')
}

/** 扫描 pages 与 route.config，生成路由列表（path、folderPath、meta） */
function buildRouteMetaList(): RouteMetaEntry[] {
  const pageModules = import.meta.glob<unknown>('@/pages/**/index.tsx')
  const configModules = import.meta.glob<{ default: RouteMeta }>('@/pages/**/route.config.ts', {
    eager: true,
  })

  const metaByFolder = new Map<string, RouteMeta>()
  for (const [key, mod] of Object.entries(configModules)) {
    const meta = mod?.default
    if (!meta || typeof meta !== 'object') continue
    const normalized = key.replace(/\\/g, '/')
    const m = normalized.match(/pages[/](.+)[/]route\.config\.ts$/)
    if (m) metaByFolder.set(m[1], meta)
  }

  const folderPaths = Object.keys(pageModules)
    .map(getFolderPathFromKey)
    .filter(Boolean)

  const seenPaths = new Set<string>()
  const entries: RouteMetaEntry[] = []

  folderPaths.forEach((folderPath, index) => {
    const path = folderPathToRoutePath(folderPath)
    if (seenPaths.has(path)) return
    seenPaths.add(path)

    const custom = metaByFolder.get(folderPath)
    const defaultTitleKey = path === '/' ? 'menu.home' : `menu.${pathToMenuKey(path)}`
    const meta: RouteMeta = {
      titleKey: custom?.titleKey ?? defaultTitleKey,
      order: custom?.order ?? index,
      hideInMenu: custom?.hideInMenu,
    }
    entries.push({ path, folderPath, meta })
  })

  entries.sort((a, b) => (a.meta.order ?? 99) - (b.meta.order ?? 99))
  return entries
}

export const routeMetaList: RouteMetaEntry[] = buildRouteMetaList()

const metaByPath = new Map<string, RouteMeta>(routeMetaList.map((e) => [e.path, e.meta]))
const folderByPath = new Map<string, string>(routeMetaList.map((e) => [e.path, e.folderPath]))

/** 根据 pathname 取 meta，store / 菜单仅依赖此 */
export function getMeta(pathname: string): RouteMeta | undefined {
  return metaByPath.get(pathname || '/')
}

/** path -> pages 下文件夹路径（含嵌套，如 System/Manage），供 router 懒加载 */
export function pathToFolder(path: string): string {
  return folderByPath.get(path) ?? ''
}
