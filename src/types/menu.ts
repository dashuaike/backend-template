/** 后端返回的菜单项结构，可与 routeConfig 并存：有后端数据时优先用后端 */
export interface BackendMenuItem {
  path: string
  /** 直接文案（与 titleKey 二选一） */
  title?: string
  /** i18n key（与 title 二选一） */
  titleKey?: string
  /** 图标名，如 HomeOutlined、FileTextOutlined，对应 @ant-design/icons */
  icon?: string
  order?: number
  hideInMenu?: boolean
  /** 子菜单（嵌套路由/子页面） */
  children?: BackendMenuItem[]
}

/** 将后端菜单树拍平为可访问的 path 列表（含子节点） */
export function getAccessiblePaths(items: BackendMenuItem[]): Set<string> {
  const set = new Set<string>()
  function walk(list: BackendMenuItem[]) {
    for (const item of list) {
      set.add(item.path)
      if (item.children?.length) walk(item.children)
    }
  }
  walk(items)
  return set
}
