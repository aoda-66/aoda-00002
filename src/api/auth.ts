import service from './index'

export interface LoginForm {
  username: string
  password: string
}

export interface LoginResponse {
  token: string
  user: {
    id: number
    name: string
    avatar: string
    role: string
  }
}

export const login = (data: LoginForm) => {
  return service.post<LoginResponse>('/auth/login', data)
}

export const logout = () => {
  return service.post('/auth/logout')
}

export const getUserInfo = () => {
  return service.get('/auth/info')
}
