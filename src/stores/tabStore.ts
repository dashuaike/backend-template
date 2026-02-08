import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getMeta } from '@/config/routeMeta'

const TAB_STORAGE_KEY = 'app_tabs'
const HOME_PATH = '/'

export interface TabItem {
  key: string
  pathname: string
  path: string
  titleKey: string
  queryLabel?: string
}

export interface AddTabOptions {
  pathname: string
  path: string
  titleKey: string
  /** 为 true 时按 path（含 search）区分 Tab，否则同一 pathname 只占一个 Tab */
  isMulti?: boolean
  queryLabel?: string
}

interface TabState {
  tabs: TabItem[]
  activeKey: string
  addTab: (options: AddTabOptions) => void
  removeTab: (key: string) => void
  setActiveKey: (key: string) => void
  removeOtherTabs: (key: string) => void
  removeAllTabs: () => void
  getCachedKeys: () => Set<string>
}

/** 从 search 生成 Tab 显示后缀：仅 id 时返回值，多参数时返回 key=value 拼接 */
function getQueryLabel(search: string): string | undefined {
  if (!search) return undefined
  try {
    const params = new URLSearchParams(search)
    const entries = [...params.entries()]
    if (entries.length === 0) return undefined
    if (entries.length === 1 && entries[0][0] === 'id') return entries[0][1]
    return entries.map(([k, v]) => `${k}=${v}`).join(', ')
  } catch {
    // ignore
  }
  return undefined
}

/** 根据 pathname + search 得到 addTab 所需参数；isMulti 由跳转方传入，不写进路由 */
export function getAddTabOptionsFromLocation(
  pathname: string,
  search: string = '',
  overrides?: { isMulti?: boolean; queryLabel?: string }
): AddTabOptions {
  const path = pathname + search
  const meta = getMeta(pathname || '/')
  return {
    pathname,
    path,
    titleKey: meta?.titleKey ?? 'menu.home',
    isMulti: overrides?.isMulti ?? false,
    queryLabel: overrides?.queryLabel ?? getQueryLabel(search),
  }
}

function isHomeTab(tab: TabItem) {
  return tab.pathname === HOME_PATH
}

export const useTabStore = create<TabState>()(
  persist(
    (set, get) => ({
      tabs: [],
      activeKey: '',

      addTab: (options) => {
    const { pathname, path, titleKey, isMulti, queryLabel } = options
    if (pathname === HOME_PATH) return
    const key = isMulti ? path : pathname
    set((state) => {
      const exists = state.tabs.some((t) => t.key === key)
      const updateTabPayload = (t: TabItem) =>
        t.key === key ? { ...t, path, queryLabel } : t

      if (exists) {
        const tabs = state.tabs.map(updateTabPayload)
        if (state.activeKey === key) return { tabs }
        return { tabs, activeKey: key }
      }
      const newTab: TabItem = {
        key,
        pathname,
        path,
        titleKey,
        queryLabel,
      }
      return {
        tabs: [...state.tabs, newTab],
        activeKey: key,
      }
    })
  },

      removeTab: (key) => {
        set((state) => {
          const list = state.tabs.filter((t) => t.key !== key)
          const idx = state.tabs.findIndex((t) => t.key === key)
          let nextKey = state.activeKey
          if (state.activeKey === key) {
            if (list.length > 0) {
              if (idx > 0) nextKey = state.tabs[idx - 1].key
              else nextKey = list[0].key
            } else nextKey = ''
          }
          return { tabs: list, activeKey: nextKey }
        })
      },

      setActiveKey: (key) => set({ activeKey: key }),

      removeOtherTabs: (key) =>
        set((state) => ({
          tabs: state.tabs.filter((t) => t.key === key),
          activeKey: key,
        })),

      removeAllTabs: () => set({ tabs: [], activeKey: '' }),

      getCachedKeys: () => new Set(get().tabs.map((t) => t.key)),
    }),
    {
      name: TAB_STORAGE_KEY,
      partialize: (state) => ({
        tabs: state.tabs.filter((t) => !isHomeTab(t)),
        activeKey: state.activeKey,
      }),
    }
  )
)
