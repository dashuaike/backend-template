import { create } from 'zustand'
import type { BackendMenuItem } from '@/types/menu'

interface MenuState {
  /** 后端菜单列表，为 null 时使用前端 routeConfig 生成菜单 */
  items: BackendMenuItem[] | null
  setMenuItems: (items: BackendMenuItem[] | null) => void
}

export const useMenuStore = create<MenuState>((set) => ({
  items: null,
  setMenuItems: (items) => set({ items }),
}))
