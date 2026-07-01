import service from './index'

export interface OverviewData {
  totalStudents: number
  totalCourses: number
  todayClasses: number
  activeStudents: number
  studentGrowth: number[]
  classCount: number[]
}

export interface ProgressData {
  studentId: number
  studentName: string
  courseName: string
  completedLessons: number
  totalLessons: number
  progress: number
  lastStudyTime: string
}

export const getOverview = () => {
  return service.get<OverviewData>('/reports/overview')
}

export const getProgress = (params: { page: number; size: number; studentId?: number }) => {
  return service.get<{ list: ProgressData[]; total: number }>('/reports/progress', { params })
}
