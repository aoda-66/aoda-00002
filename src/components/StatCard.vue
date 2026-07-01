<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  title: string
  value: string | number
  icon: Component
  color?: string
}>()
</script>

<template>
  <div class="bg-white rounded-lg shadow-sm p-6 flex items-center gap-4">
    <div 
      :class="[
        'w-12 h-12 rounded-lg flex items-center justify-center',
        color || 'bg-primary-100'
      ]"
    >
      <component :is="icon" :class="color ? 'text-white' : 'text-primary-600'" class="w-6 h-6" />
    </div>
    <div>
      <p class="text-gray-500 text-sm">{{ title }}</p>
      <p class="text-2xl font-bold text-gray-800 mt-1">{{ value }}</p>
    </div>
  </div>
</template>
