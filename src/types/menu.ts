/** 后端返回的菜单项：path、图标、子节点；菜单文案优先用前端 config 的 titleKey */
export interface BackendMenuItem {
  path: string
  /** 直接文案（无 config 或需后端动态标题时用） */
  title?: string
  /** i18n key（无 config 时兜底用） */
  titleKey?: string
  /** 图标名，如 HomeOutlined，对应 @ant-design/icons */
  icon?: string
  hideInMenu?: boolean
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
