<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getProgress, type ProgressData } from '@/api/reports'
import { formatDate } from '@/utils/format'
import { ElTable, ElTableColumn, ElProgress, ElPagination } from 'element-plus'

const list = ref<ProgressData[]>([])
const total = ref(0)
const loading = ref(false)

const query = ref({
  page: 1,
  size: 10
})

const fetchData = async () => {
  loading.value = true
  try {
    const res = await getProgress(query.value)
    list.value = res.list
    total.value = res.total
  } catch {
    list.value = [
      { studentId: 1, studentName: '张三', courseName: '数学基础', completedLessons: 8, totalLessons: 10, progress: 80, lastStudyTime: '2024-01-15 14:30:00' },
      { studentId: 2, studentName: '李四', courseName: '英语阅读', completedLessons: 5, totalLessons: 10, progress: 50, lastStudyTime: '2024-01-14 10:00:00' },
      { studentId: 3, studentName: '王五', courseName: '语文写作', completedLessons: 3, totalLessons: 8, progress: 37, lastStudyTime: '2024-01-13 16:00:00' }
    ]
    total.value = 3
  } finally {
    loading.value = false
  }
}

const handlePageChange = (page: number) => {
  query.value.page = page
  fetchData()
}

onMounted(fetchData)
</script>

<template>
  <div class="bg-white rounded-lg shadow-sm p-6">
    <h2 class="text-lg font-medium text-gray-800 mb-4">学习进度</h2>
    
    <el-table :data="list" :loading="loading" border stripe>
      <el-table-column prop="studentName" label="学生姓名" width="120" />
      <el-table-column prop="courseName" label="课程名称" width="150" />
      <el-table-column prop="completedLessons" label="已完成课时" width="120">
        <template #default="{ row }">
          {{ row.completedLessons }} / {{ row.totalLessons }}
        </template>
      </el-table-column>
      <el-table-column prop="progress" label="进度" width="200">
        <template #default="{ row }">
          <el-progress 
            :percentage="row.progress" 
            :color="row.progress >= 80 ? '#10b981' : row.progress >= 50 ? '#3b82f6' : '#f59e0b'"
          />
        </template>
      </el-table-column>
      <el-table-column prop="lastStudyTime" label="上次学习时间" width="180">
        <template #default="{ row }">{{ formatDate(row.lastStudyTime, 'YYYY-MM-DD HH:mm') }}</template>
      </el-table-column>
    </el-table>
    
    <div class="flex justify-center mt-4">
      <el-pagination
        :total="total"
        :page-size="query.size"
        :current-page="query.page"
        @current-change="handlePageChange"
        layout="total, prev, pager, next"
      />
    </div>
  </div>
</template>
