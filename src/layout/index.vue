<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { 
  Home, 
  Users, 
  BookOpen, 
  BarChart, 
  Settings,
  Menu,
  X,
  User
} from '@element-plus/icons-vue'
import { ElMenu, ElMenuItem, ElSubMenu, ElButton, ElDropdown, ElDropdownMenu, ElDropdownItem } from 'element-plus'

const router = useRouter()
const route = useRoute()
const isCollapse = ref(false)

const iconMap: Record<string, unknown> = {
  home: Home,
  users: Users,
  'book-open': BookOpen,
  'bar-chart': BarChart,
  settings: Settings
}

const currentPath = computed(() => {
  return route.path
})

const menuItems = computed(() => {
  return router.options.routes.filter(route => {
    return route.path !== '/login' && !route.path.includes(':') && !route.meta?.hidden
  })
})

const handleMenuClick = (index: string) => {
  router.push(index)
}

const handleLogout = () => {
  localStorage.removeItem('token')
  router.push('/login')
}

const toggleSidebar = () => {
  isCollapse.value = !isCollapse.value
}
</script>

<template>
  <div class="flex h-screen bg-gray-100">
    <aside 
      :class="[
        'bg-white shadow-md transition-all duration-300 flex flex-col',
        isCollapse ? 'w-20' : 'w-64'
      ]"
    >
      <div class="h-16 flex items-center justify-center border-b">
        <div v-if="!isCollapse" class="text-xl font-bold text-primary-600">伴学管理</div>
        <div v-else class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
          <span class="text-white text-sm">管</span>
        </div>
      </div>
      
      <el-menu
        :default-active="currentPath"
        :collapse="isCollapse"
        mode="vertical"
        class="flex-1"
        @select="handleMenuClick"
      >
        <template v-for="item in menuItems" :key="item.path">
          <el-sub-menu v-if="item.children?.length" :index="item.path">
            <template #title>
              <component :is="iconMap[item.meta?.icon as string]" />
              <span>{{ item.meta?.title }}</span>
            </template>
            <el-menu-item 
              v-for="child in item.children" 
              :key="child.path" 
              :index="child.path"
              v-show="!child.meta?.hidden"
            >
              {{ child.meta?.title }}
            </el-menu-item>
          </el-sub-menu>
          <el-menu-item v-else :index="item.path">
            <component :is="iconMap[item.meta?.icon as string]" />
            <span>{{ item.meta?.title }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </aside>
    
    <div class="flex-1 flex flex-col overflow-hidden">
      <header class="h-16 bg-white shadow-sm flex items-center justify-between px-6">
        <div class="flex items-center gap-4">
          <el-button @click="toggleSidebar" icon="Menu" circle />
          <div class="text-lg font-medium text-gray-800">{{ route.meta?.title }}</div>
        </div>
        
        <el-dropdown>
          <span class="flex items-center gap-2 cursor-pointer">
            <div class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <User class="w-5 h-5 text-gray-600" />
            </div>
            <span class="text-gray-700">管理员</span>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="router.push('/settings/profile')">个人信息</el-dropdown-item>
              <el-dropdown-item @click="router.push('/settings/password')">修改密码</el-dropdown-item>
              <el-dropdown-item divided @click="handleLogout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </header>
      
      <main class="flex-1 overflow-auto p-6">
        <router-view />
      </main>
    </div>
  </div>
</template>
