import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('access_token') || '',
    userRole: localStorage.getItem('userRole') || '',
    isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
    user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null,
  }),
  actions: {
    setUserInfo({ token, userRole, isLoggedIn, user }) {
      this.token = token
      this.userRole = userRole
      this.isLoggedIn = isLoggedIn
      this.user = user
      localStorage.setItem('access_token', token)
      localStorage.setItem('userRole', userRole)
      localStorage.setItem('isLoggedIn', isLoggedIn)
      localStorage.setItem('user', JSON.stringify(user))
    },
    clearUserInfo() {
      this.token = ''
      this.userRole = ''
      this.isLoggedIn = false
      this.user = null
      localStorage.removeItem('access_token')
      localStorage.removeItem('userRole')
      localStorage.removeItem('isLoggedIn')
      localStorage.removeItem('user')
    }
  }
}) 