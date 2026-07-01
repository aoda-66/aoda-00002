import service from './index'
import type { PageResult } from './students'

export interface Course {
  id: number
  name: string
  subject: string
  grade: string
  description: string
  status: number
  createdAt: string
  updatedAt: string
}

export interface CourseSchedule {
  id: number
  courseId: number
  courseName: string
  teacherName: string
  date: string
  startTime: string
  endTime: string
  location: string
  students: number
  status: number
}

export interface CourseQuery {
  page: number
  size: number
  name?: string
  subject?: string
  status?: number
}

export const getCourses = (params: CourseQuery) => {
  return service.get<PageResult<Course>>('/courses', { params })
}

export const getCourseById = (id: number) => {
  return service.get<Course>(`/courses/${id}`)
}

export const createCourse = (data: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>) => {
  return service.post<Course>('/courses', data)
}

export const updateCourse = (id: number, data: Partial<Course>) => {
  return service.put<Course>(`/courses/${id}`, data)
}

export const deleteCourse = (id: number) => {
  return service.delete(`/courses/${id}`)
}

export const getCourseSchedules = (params: { page: number; size: number; courseId?: number }) => {
  return service.get<PageResult<CourseSchedule>>('/courses/schedules', { params })
}

export const createCourseSchedule = (data: Omit<CourseSchedule, 'id'>) => {
  return service.post<CourseSchedule>('/courses/schedules', data)
}
