<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getOverview } from '@/api/reports'
import StatCard from '@/components/StatCard.vue'
import { Users, BookOpen, Calendar, Activity, TrendingUp, Clock } from '@element-plus/icons-vue'
import * as echarts from 'echarts'

const stats = ref({
  totalStudents: 0,
  totalCourses: 0,
  todayClasses: 0,
  activeStudents: 0,
  studentGrowth: [120, 150, 180, 220, 280, 320, 380],
  classCount: [8, 12, 10, 15, 18, 14, 20]
})

const chartRef = ref<HTMLDivElement | null>(null)
let chartInstance: echarts.ECharts | null = null

const initChart = () => {
  if (!chartRef.value) return
  chartInstance = echarts.init(chartRef.value)
  const option: echarts.EChartsOption = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['学生增长', '课程数量']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '学生增长',
        type: 'line',
        data: stats.value.studentGrowth,
        smooth: true,
        itemStyle: { color: '#3b82f6' }
      },
      {
        name: '课程数量',
        type: 'bar',
        data: stats.value.classCount,
        itemStyle: { color: '#10b981' }
      }
    ]
  }
  chartInstance.setOption(option)
}

onMounted(async () => {
  try {
    const res = await getOverview()
    stats.value = res
  } catch {
    stats.value = {
      totalStudents: 1256,
      totalCourses: 86,
      todayClasses: 12,
      activeStudents: 892,
      studentGrowth: [120, 150, 180, 220, 280, 320, 380],
      classCount: [8, 12, 10, 15, 18, 14, 20]
    }
  }
  initChart()
  window.addEventListener('resize', () => chartInstance?.resize())
})
</script>

<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <StatCard 
        title="学生总数" 
        :value="stats.totalStudents" 
        :icon="Users"
      />
      <StatCard 
        title="课程总数" 
        :value="stats.totalCourses" 
        :icon="BookOpen"
        color="bg-green-100"
      />
      <StatCard 
        title="今日课程" 
        :value="stats.todayClasses" 
        :icon="Calendar"
        color="bg-orange-100"
      />
      <StatCard 
        title="活跃学生" 
        :value="stats.activeStudents" 
        :icon="Activity"
        color="bg-purple-100"
      />
      <StatCard 
        title="本周增长" 
        :value="+12.5%" 
        :icon="TrendingUp"
        color="bg-blue-100"
      />
      <StatCard 
        title="平均课时" 
        :value="45分钟" 
        :icon="Clock"
        color="bg-gray-100"
      />
    </div>
    
    <div class="bg-white rounded-lg shadow-sm p-6">
      <h3 class="text-lg font-medium text-gray-800 mb-4">数据趋势</h3>
      <div ref="chartRef" class="w-full h-80"></div>
    </div>
  </div>
</template>
