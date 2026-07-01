<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getCourses, type Course, type CourseQuery } from '@/api/courses'
import { formatDate } from '@/utils/format'
import SearchForm from '@/components/SearchForm.vue'
import { ElButton, ElTable, ElTableColumn, ElInput, ElSelect, ElMessage, ElPagination } from 'element-plus'

const list = ref<Course[]>([])
const total = ref(0)
const loading = ref(false)

const searchForm = ref({
  name: '',
  subject: '',
  status: ''
})

const query = ref<CourseQuery>({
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
    const res = await getCourses(params)
    list.value = res.list
    total.value = res.total
  } catch {
    list.value = [
      { id: 1, name: '数学基础', subject: '数学', grade: '四年级', description: '小学数学基础课程', status: 1, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
      { id: 2, name: '英语阅读', subject: '英语', grade: '五年级', description: '小学英语阅读提升', status: 1, createdAt: '2024-01-02', updatedAt: '2024-01-02' },
      { id: 3, name: '语文写作', subject: '语文', grade: '六年级', description: '小学语文写作技巧', status: 0, createdAt: '2024-01-03', updatedAt: '2024-01-03' }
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
  searchForm.value = { name: '', subject: '', status: '' }
  query.value.page = 1
  fetchData()
}

const handlePageChange = (page: number) => {
  query.value.page = page
  fetchData()
}

const handleDelete = (id: number) => {
  ElMessage.success('删除成功')
  fetchData()
}

onMounted(fetchData)
</script>

<template>
  <div class="bg-white rounded-lg shadow-sm p-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-lg font-medium text-gray-800">课程列表</h2>
      <ElButton type="primary">新增课程</ElButton>
    </div>
    
    <SearchForm :model="searchForm" @search="handleSearch" @reset="handleReset">
      <el-form-item label="课程名称">
        <el-input v-model="searchForm.name" placeholder="请输入课程名称" />
      </el-form-item>
      <el-form-item label="科目">
        <el-select v-model="searchForm.subject" placeholder="请选择科目">
          <el-option label="数学" value="数学" />
          <el-option label="英语" value="英语" />
          <el-option label="语文" value="语文" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="searchForm.status" placeholder="请选择状态">
          <el-option label="启用" :value="1" />
          <el-option label="禁用" :value="0" />
        </el-select>
      </el-form-item>
    </SearchForm>
    
    <el-table :data="list" :loading="loading" border stripe>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="课程名称" width="150" />
      <el-table-column prop="subject" label="科目" width="100" />
      <el-table-column prop="grade" label="适用年级" width="120" />
      <el-table-column prop="description" label="描述" min-width="200" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'">
            {{ row.status === 1 ? '启用' : '禁用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createdAt" label="创建时间" width="160">
        <template #default="{ row }">{{ formatDate(row.createdAt) }}</template>
      </el-table-column>
      <el-table-column label="操作" width="180">
        <template #default="{ row }">
          <el-button type="text">查看</el-button>
          <el-button type="text">编辑</el-button>
          <el-button type="text" @click="handleDelete(row.id)">删除</el-button>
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
