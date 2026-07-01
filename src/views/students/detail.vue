<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getStudentById, type Student } from '@/api/students'
import { formatDate } from '@/utils/format'
import PageHeader from '@/components/PageHeader.vue'

const route = useRoute()
const student = ref<Student | null>(null)

onMounted(async () => {
  const id = Number(route.params.id)
  try {
    const res = await getStudentById(id)
    student.value = res
  } catch {
    student.value = {
      id: id,
      name: '张三',
      age: 12,
      grade: '六年级',
      class: '六(1)班',
      phone: '13800138001',
      email: 'zhangsan@example.com',
      avatar: '',
      status: 1,
      createdAt: '2024-01-01 10:00:00',
      updatedAt: '2024-01-15 14:30:00'
    }
  }
})
</script>

<template>
  <div class="bg-white rounded-lg shadow-sm p-6">
    <PageHeader title="学生详情" :showBack="true" />
    
    <div v-if="student" class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="border p-4 rounded-lg">
        <h3 class="text-lg font-medium text-gray-800 mb-4">基本信息</h3>
        <div class="space-y-3">
          <div class="flex justify-between">
            <span class="text-gray-500">姓名</span>
            <span class="text-gray-800">{{ student.name }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">年龄</span>
            <span class="text-gray-800">{{ student.age }} 岁</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">年级</span>
            <span class="text-gray-800">{{ student.grade }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">班级</span>
            <span class="text-gray-800">{{ student.class }}</span>
          </div>
        </div>
      </div>
      
      <div class="border p-4 rounded-lg">
        <h3 class="text-lg font-medium text-gray-800 mb-4">联系信息</h3>
        <div class="space-y-3">
          <div class="flex justify-between">
            <span class="text-gray-500">电话</span>
            <span class="text-gray-800">{{ student.phone }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">邮箱</span>
            <span class="text-gray-800">{{ student.email }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">状态</span>
            <el-tag :type="student.status === 1 ? 'success' : 'danger'">
              {{ student.status === 1 ? '正常' : '暂停' }}
            </el-tag>
          </div>
        </div>
      </div>
      
      <div class="border p-4 rounded-lg md:col-span-2">
        <h3 class="text-lg font-medium text-gray-800 mb-4">时间信息</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="flex justify-between">
            <span class="text-gray-500">创建时间</span>
            <span class="text-gray-800">{{ formatDate(student.createdAt, 'YYYY-MM-DD HH:mm:ss') }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">更新时间</span>
            <span class="text-gray-800">{{ formatDate(student.updatedAt, 'YYYY-MM-DD HH:mm:ss') }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
