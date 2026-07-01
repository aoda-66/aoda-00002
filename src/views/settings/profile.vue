<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import { ElForm, ElFormItem, ElInput, ElButton, ElMessage } from 'element-plus'

const form = ref({
  name: '管理员',
  email: 'admin@example.com',
  phone: '13800138000',
  avatar: '',
  role: '管理员'
})

const handleSubmit = () => {
  ElMessage.success('保存成功')
}
</script>

<template>
  <div class="bg-white rounded-lg shadow-sm p-6">
    <PageHeader title="个人信息" />
    
    <el-form :model="form" label-width="120px">
      <el-form-item label="用户名">
        <el-input v-model="form.name" />
      </el-form-item>
      
      <el-form-item label="邮箱">
        <el-input v-model="form.email" />
      </el-form-item>
      
      <el-form-item label="电话">
        <el-input v-model="form.phone" />
      </el-form-item>
      
      <el-form-item label="角色">
        <el-input v-model="form.role" disabled />
      </el-form-item>
      
      <el-form-item>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
