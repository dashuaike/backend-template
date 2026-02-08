import { create } from 'zustand'

interface UserState {
  name: string
  avatar?: string
  setUser: (name: string, avatar?: string) => void
}

export const useUserStore = create<UserState>((set) => ({
  name: 'Admin',
  avatar: undefined,
  setUser: (name, avatar) => set({ name, avatar }),
}))
