<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import { validatePassword } from '@/utils/validate'
import { ElForm, ElFormItem, ElInput, ElButton, ElMessage } from 'element-plus'

const form = ref({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const rules = {
  oldPassword: [
    { required: true, message: '请输入原密码', trigger: 'blur' }
  ],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { validator: (_, value: string, callback: (error?: Error) => void) => {
      if (!validatePassword(value)) {
        callback(new Error('密码至少6位'))
      } else {
        callback()
      }
    }, trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    { validator: (_, value: string, callback: (error?: Error) => void) => {
      if (value !== form.value.newPassword) {
        callback(new Error('两次输入的密码不一致'))
      } else {
        callback()
      }
    }, trigger: 'blur' }
  ]
}

const handleSubmit = () => {
  ElMessage.success('密码修改成功')
  form.value = { oldPassword: '', newPassword: '', confirmPassword: '' }
}
</script>

<template>
  <div class="bg-white rounded-lg shadow-sm p-6">
    <PageHeader title="修改密码" />
    
    <el-form :model="form" :rules="rules" label-width="120px" class="max-w-md">
      <el-form-item label="原密码" prop="oldPassword">
        <el-input v-model="form.oldPassword" type="password" show-password />
      </el-form-item>
      
      <el-form-item label="新密码" prop="newPassword">
        <el-input v-model="form.newPassword" type="password" show-password />
      </el-form-item>
      
      <el-form-item label="确认密码" prop="confirmPassword">
        <el-input v-model="form.confirmPassword" type="password" show-password />
      </el-form-item>
      
      <el-form-item>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
