<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getCourseSchedules, type CourseSchedule } from '@/api/courses'
import { formatDate } from '@/utils/format'
import SearchForm from '@/components/SearchForm.vue'
import { ElButton, ElTable, ElTableColumn, ElSelect, ElMessage, ElPagination } from 'element-plus'

const list = ref<CourseSchedule[]>([])
const total = ref(0)
const loading = ref(false)

const searchForm = ref({
  courseId: ''
})

const query = ref({
  page: 1,
  size: 10
})

const fetchData = async () => {
  loading.value = true
  try {
    const params = {
      ...query.value,
      ...searchForm.value
    }
    const res = await getCourseSchedules(params)
    list.value = res.list
    total.value = res.total
  } catch {
    list.value = [
      { id: 1, courseId: 1, courseName: '数学基础', teacherName: '李老师', date: '2024-01-15', startTime: '09:00', endTime: '10:30', location: '教室A', students: 20, status: 1 },
      { id: 2, courseId: 1, courseName: '数学基础', teacherName: '李老师', date: '2024-01-16', startTime: '14:00', endTime: '15:30', location: '教室A', students: 18, status: 1 },
      { id: 3, courseId: 2, courseName: '英语阅读', teacherName: '王老师', date: '2024-01-17', startTime: '10:00', endTime: '11:30', location: '教室B', students: 25, status: 0 }
    ]
    total.value = 3
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  query.value.page = 1
  fetchData()
}

const handleReset = () => {
  searchForm.value = { courseId: '' }
  query.value.page = 1
  fetchData()
}

const handlePageChange = (page: number) => {
  query.value.page = page
  fetchData()
}

onMounted(fetchData)
</script>

<template>
  <div class="bg-white rounded-lg shadow-sm p-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-lg font-medium text-gray-800">课程安排</h2>
      <ElButton type="primary">新增安排</ElButton>
    </div>
    
    <SearchForm :model="searchForm" @search="handleSearch" @reset="handleReset">
      <el-form-item label="课程">
        <el-select v-model="searchForm.courseId" placeholder="请选择课程">
          <el-option label="数学基础" :value="1" />
          <el-option label="英语阅读" :value="2" />
          <el-option label="语文写作" :value="3" />
        </el-select>
      </el-form-item>
    </SearchForm>
    
    <el-table :data="list" :loading="loading" border stripe>
      <el-table-column prop="courseName" label="课程名称" width="150" />
      <el-table-column prop="teacherName" label="授课老师" width="120" />
      <el-table-column prop="date" label="日期" width="120">
        <template #default="{ row }">{{ formatDate(row.date) }}</template>
      </el-table-column>
      <el-table-column prop="startTime" label="开始时间" width="100" />
      <el-table-column prop="endTime" label="结束时间" width="100" />
      <el-table-column prop="location" label="地点" width="120" />
      <el-table-column prop="students" label="学生人数" width="100" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'">
            {{ row.status === 1 ? '已安排' : '已取消' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="150">
        <template #default="{ row }">
          <el-button type="text">编辑</el-button>
          <el-button type="text">取消</el-button>
        </template>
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
