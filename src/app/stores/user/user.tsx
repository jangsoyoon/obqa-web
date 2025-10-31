import { create } from 'zustand'

interface UserState {
  users: number
  increaseUsers: () => void
  resetUsers: () => void
  setUsers: (newUsers: number) => void
}

export const useUser = create<UserState>((set) => ({
  users: 0,
  increaseUsers: () => set((state) => ({ users: state.users + 1 })),
  resetUsers: () => set({ users: 0 }),
  setUsers: (newUsers) => set({ users: newUsers }),
}))
