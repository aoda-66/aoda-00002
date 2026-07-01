import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login as loginApi, getUserInfo, type LoginForm } from '@/api/auth'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref<{
    id: number
    name: string
    avatar: string
    role: string
  } | null>(null)

  const login = async (data: LoginForm) => {
    const res = await loginApi(data)
    token.value = res.token
    localStorage.setItem('token', res.token)
    userInfo.value = res.user
    return res
  }

  const fetchUserInfo = async () => {
    const res = await getUserInfo()
    userInfo.value = res.user
    return res
  }

  const logout = () => {
    token.value = ''
    userInfo.value = null
    localStorage.removeItem('token')
  }

  return {
    token,
    userInfo,
    login,
    fetchUserInfo,
    logout
  }
})
