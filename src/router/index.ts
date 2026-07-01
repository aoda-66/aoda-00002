import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import Layout from '@/layout/index.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/dashboard',
    component: Layout,
    name: 'Dashboard',
    meta: { title: '首页', icon: 'home' },
    children: [
      {
        path: '',
        component: () => import('@/views/dashboard/index.vue')
      }
    ]
  },
  {
    path: '/students',
    component: Layout,
    redirect: '/students/list',
    meta: { title: '学生管理', icon: 'users' },
    children: [
      {
        path: 'list',
        name: 'StudentList',
        component: () => import('@/views/students/list.vue'),
        meta: { title: '学生列表' }
      },
      {
        path: 'detail/:id',
        name: 'StudentDetail',
        component: () => import('@/views/students/detail.vue'),
        meta: { title: '学生详情', hidden: true }
      }
    ]
  },
  {
    path: '/courses',
    component: Layout,
    redirect: '/courses/list',
    meta: { title: '课程管理', icon: 'book-open' },
    children: [
      {
        path: 'list',
        name: 'CourseList',
        component: () => import('@/views/courses/list.vue'),
        meta: { title: '课程列表' }
      },
      {
        path: 'schedule',
        name: 'CourseSchedule',
        component: () => import('@/views/courses/schedule.vue'),
        meta: { title: '课程安排' }
      }
    ]
  },
  {
    path: '/reports',
    component: Layout,
    redirect: '/reports/overview',
    meta: { title: '数据报表', icon: 'bar-chart' },
    children: [
      {
        path: 'overview',
        name: 'ReportOverview',
        component: () => import('@/views/reports/overview.vue'),
        meta: { title: '数据概览' }
      },
      {
        path: 'progress',
        name: 'ReportProgress',
        component: () => import('@/views/reports/progress.vue'),
        meta: { title: '学习进度' }
      }
    ]
  },
  {
    path: '/settings',
    component: Layout,
    redirect: '/settings/profile',
    meta: { title: '系统设置', icon: 'settings' },
    children: [
      {
        path: 'profile',
        name: 'SettingsProfile',
        component: () => import('@/views/settings/profile.vue'),
        meta: { title: '个人信息' }
      },
      {
        path: 'password',
        name: 'SettingsPassword',
        component: () => import('@/views/settings/password.vue'),
        meta: { title: '修改密码' }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/404.vue'),
    meta: { title: '页面不存在' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.path !== '/login' && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router
