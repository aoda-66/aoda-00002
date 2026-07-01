import service from './index'

export interface Student {
  id: number
  name: string
  age: number
  grade: string
  class: string
  phone: string
  email: string
  avatar: string
  status: number
  createdAt: string
  updatedAt: string
}

export interface StudentQuery {
  page: number
  size: number
  name?: string
  grade?: string
  status?: number
}

export interface PageResult<T> {
  list: T[]
  total: number
  page: number
  size: number
}

export const getStudents = (params: StudentQuery) => {
  return service.get<PageResult<Student>>('/students', { params })
}

export const getStudentById = (id: number) => {
  return service.get<Student>(`/students/${id}`)
}

export const createStudent = (data: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>) => {
  return service.post<Student>('/students', data)
}

export const updateStudent = (id: number, data: Partial<Student>) => {
  return service.put<Student>(`/students/${id}`, data)
}

export const deleteStudent = (id: number) => {
  return service.delete(`/students/${id}`)
}
