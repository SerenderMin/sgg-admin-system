<template>
  <ScreenCard title="年度游客量对比">
    <template #extra>
      <span>单位：万人</span>
    </template>
    <div ref="chartRef" class="annual-compare__chart"></div>
  </ScreenCard>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import type { EChartsOption } from 'echarts'
import ScreenCard from '@/components/screen-card/index.vue'
import { useEcharts } from '@/composables/useEcharts'

defineOptions({
  name: 'AnnualCompare'
})

const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']

const yearList = [
  {
    name: '2021年',
    color: '#bde0fe',
    data: [120, 165, 150, 210, 240, 280, 350, 340, 280, 240, 190, 160]
  },
  {
    name: '2022年',
    color: '#ffc8dd',
    data: [150, 200, 185, 250, 300, 340, 400, 390, 320, 280, 230, 195]
  },
  {
    name: '2023年',
    color: '#cdb4db',
    data: [200, 260, 245, 310, 370, 430, 520, 500, 420, 350, 290, 250]
  }
]

const { chartRef, initChart } = useEcharts()

const getOption = (): EChartsOption => ({
  tooltip: {
    trigger: 'axis',
    confine: true,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderColor: '#cdb4db',
    textStyle: { color: '#7c616c', fontSize: 12 }
  },
  legend: {
    top: 0,
    right: 0,
    icon: 'roundRect',
    itemWidth: 12,
    itemHeight: 6,
    itemGap: 10,
    textStyle: { color: '#7c616c', fontSize: 10 }
  },
  grid: {
    top: '22%',
    right: '2%',
    bottom: '4%',
    left: '2%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: months,
    axisLine: { lineStyle: { color: 'rgba(124, 97, 108, 0.2)' } },
    axisTick: { show: false },
    axisLabel: { color: '#9d8a94', fontSize: 10, interval: 1 }
  },
  yAxis: {
    type: 'value',
    max: 600,
    axisLabel: { color: '#9d8a94', fontSize: 10 },
    splitLine: {
      lineStyle: { color: 'rgba(124, 97, 108, 0.1)', type: 'dashed' }
    }
  },
  series: yearList.map((item) => ({
    name: item.name,
    type: 'line' as const,
    smooth: true,
    showSymbol: false,
    symbolSize: 5,
    data: item.data,
    lineStyle: { width: 2, color: item.color },
    itemStyle: { color: item.color },
    areaStyle: {
      opacity: 0.16,
      color: {
        type: 'linear' as const,
        x: 0,
        y: 0,
        x2: 0,
        y2: 1,
        colorStops: [
          { offset: 0, color: item.color },
          { offset: 1, color: '#ffffff' }
        ]
      }
    }
  }))
})

onMounted(() => {
  initChart(getOption())
})
</script>

<style scoped lang="scss">
.annual-compare__chart {
  width: 100%;
  height: 100%;
}
</style>