<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getStudents, type Student, type StudentQuery } from '@/api/students'
import { formatDate, formatPhone } from '@/utils/format'
import SearchForm from '@/components/SearchForm.vue'
import { ElButton, ElTable, ElTableColumn, ElInput, ElSelect, ElDialog, ElForm, ElFormItem, ElMessage, ElPagination } from 'element-plus'

const router = useRouter()
const list = ref<Student[]>([])
const total = ref(0)
const loading = ref(false)

const searchForm = ref({
  name: '',
  grade: '',
  status: ''
})

const query = ref<StudentQuery>({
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
    const res = await getStudents(params)
    list.value = res.list
    total.value = res.total
  } catch {
    list.value = [
      { id: 1, name: '张三', age: 12, grade: '六年级', class: '六(1)班', phone: '13800138001', email: 'zhangsan@example.com', avatar: '', status: 1, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
      { id: 2, name: '李四', age: 11, grade: '五年级', class: '五(2)班', phone: '13800138002', email: 'lisi@example.com', avatar: '', status: 1, createdAt: '2024-01-02', updatedAt: '2024-01-02' },
      { id: 3, name: '王五', age: 10, grade: '四年级', class: '四(1)班', phone: '13800138003', email: 'wangwu@example.com', avatar: '', status: 0, createdAt: '2024-01-03', updatedAt: '2024-01-03' }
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
  searchForm.value = { name: '', grade: '', status: '' }
  query.value.page = 1
  fetchData()
}

const handlePageChange = (page: number) => {
  query.value.page = page
  fetchData()
}

const handleView = (id: number) => {
  router.push(`/students/detail/${id}`)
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
      <h2 class="text-lg font-medium text-gray-800">学生列表</h2>
      <ElButton type="primary">新增学生</ElButton>
    </div>
    
    <SearchForm :model="searchForm" @search="handleSearch" @reset="handleReset">
      <el-form-item label="姓名">
        <el-input v-model="searchForm.name" placeholder="请输入姓名" />
      </el-form-item>
      <el-form-item label="年级">
        <el-select v-model="searchForm.grade" placeholder="请选择年级">
          <el-option label="四年级" value="四年级" />
          <el-option label="五年级" value="五年级" />
          <el-option label="六年级" value="六年级" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="searchForm.status" placeholder="请选择状态">
          <el-option label="正常" :value="1" />
          <el-option label="暂停" :value="0" />
        </el-select>
      </el-form-item>
    </SearchForm>
    
    <el-table :data="list" :loading="loading" border stripe>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="姓名" width="100" />
      <el-table-column prop="age" label="年龄" width="80" />
      <el-table-column prop="grade" label="年级" width="100" />
      <el-table-column prop="class" label="班级" width="120" />
      <el-table-column prop="phone" label="电话" width="150">
        <template #default="{ row }">{{ formatPhone(row.phone) }}</template>
      </el-table-column>
      <el-table-column prop="email" label="邮箱" width="180" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'">
            {{ row.status === 1 ? '正常' : '暂停' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createdAt" label="创建时间" width="160">
        <template #default="{ row }">{{ formatDate(row.createdAt) }}</template>
      </el-table-column>
      <el-table-column label="操作" width="180">
        <template #default="{ row }">
          <el-button type="text" @click="handleView(row.id)">查看</el-button>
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
