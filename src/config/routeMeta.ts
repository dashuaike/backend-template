/**
 * 路由从目录自动注册：扫描 pages 下 index.tsx 与 config.ts，path 由目录名推导，meta 来自同目录 config.ts（可选）。
 * 仅有 config.ts 无 index.tsx 的目录只作菜单分组，对应路由仅渲染 Outlet（内容区为 Layout 占位）。
 */

export interface RouteMeta {
  titleKey: string
  hideInMenu?: boolean
}

export interface RouteMetaEntry {
  path: string
  folderPath: string
  meta: RouteMeta
  /** 该 path 是否有 index.tsx；无则路由只渲染 Outlet */
  hasIndex: boolean
}

const INDEX_FOLDERS = new Set(['Dashboard', 'Home', 'Index'])

function pascalToKebab(s: string): string {
  return s.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
}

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

function getFolderPathFromKey(key: string): string {
  const normalized = key.replace(/\\/g, '/')
  const match = normalized.match(/[/]pages[/](.+)[/]index\.tsx$/)
  return match ? match[1].trim() : ''
}

function getFolderPathFromConfigKey(key: string): string {
  const normalized = key.replace(/\\/g, '/')
  const m = normalized.match(/pages[/](.+)[/]config\.ts$/)
  return m ? m[1].trim() : ''
}

function folderPathToRoutePath(folderPath: string): string {
  const segments = folderPath.split(/[/\\]/).filter(Boolean)
  if (segments.length === 0) return '/'
  if (segments.length === 1 && INDEX_FOLDERS.has(segments[0])) return '/'
  return '/' + segments.map(pascalToKebab).join('/')
}

function buildRouteMetaList(): RouteMetaEntry[] {
  const pageModules = import.meta.glob<unknown>('@/pages/**/index.tsx')
  const configModules = import.meta.glob<{ default: RouteMeta }>('@/pages/**/config.ts', {
    eager: true,
  })

  const metaByFolder = new Map<string, RouteMeta>()
  const configFolderPaths = new Set<string>()
  for (const [key, mod] of Object.entries(configModules)) {
    const folderPath = getFolderPathFromConfigKey(key)
    if (!folderPath) continue
    configFolderPaths.add(folderPath)
    const meta = mod?.default
    if (!meta || typeof meta !== 'object') continue
    metaByFolder.set(folderPath, meta)
  }

  const indexFolderPaths = new Set(
    Object.keys(pageModules).map(getFolderPathFromKey).filter(Boolean)
  )
  const allFolderPaths = new Set<string>([...indexFolderPaths, ...configFolderPaths])

  const seenPaths = new Set<string>()
  const entries: RouteMetaEntry[] = []

  allFolderPaths.forEach((folderPath) => {
    const path = folderPathToRoutePath(folderPath)
    if (seenPaths.has(path)) return
    seenPaths.add(path)

    const custom = metaByFolder.get(folderPath)
    const defaultTitleKey = path === '/' ? 'menu.home' : `menu.${pathToMenuKey(path)}`
    const meta: RouteMeta = {
      titleKey: custom?.titleKey ?? defaultTitleKey,
      hideInMenu: custom?.hideInMenu,
    }
    const hasIndex = indexFolderPaths.has(folderPath)
    entries.push({ path, folderPath, meta, hasIndex })
  })

  return entries
}

export const routeMetaList: RouteMetaEntry[] = buildRouteMetaList()

const metaByPath = new Map<string, RouteMeta>(routeMetaList.map((e) => [e.path, e.meta]))

export function getMeta(pathname: string): RouteMeta | undefined {
  return metaByPath.get(pathname || '/')
}
