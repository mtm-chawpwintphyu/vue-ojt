import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as null | { name: string },
  }),

  actions: {
    login(username: string, password: string) {
      if (username === 'admin' && password === '123') {
        this.user = { name: 'Admin' }
        return true
      }
      return false
    },
    logout() {
      this.user = null
    },
  },
})
