<script setup lang="ts">
import { ElButton, ElForm, ElFormItem } from 'element-plus'

defineProps<{
  model: Record<string, unknown>
}>()

const emit = defineEmits<{
  search: []
  reset: []
}>()
</script>

<template>
  <el-form :model="model" inline class="mb-4">
    <slot />
    <el-form-item>
      <el-button type="primary" @click="emit('search')">查询</el-button>
      <el-button @click="emit('reset')">重置</el-button>
    </el-form-item>
  </el-form>
</template>
