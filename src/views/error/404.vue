<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ElButton } from 'element-plus'

const router = useRouter()

const goHome = () => {
  router.push('/dashboard')
}
</script>

<template>
  <div class="flex flex-col items-center justify-center h-screen">
    <div class="text-9xl font-bold text-gray-200 mb-4">404</div>
    <h2 class="text-2xl font-medium text-gray-600 mb-2">页面不存在</h2>
    <p class="text-gray-400 mb-6">抱歉，您访问的页面不存在或已被删除</p>
    <el-button type="primary" @click="goHome">返回首页</el-button>
  </div>
</template>
