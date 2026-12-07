<template>
  <ScreenCard title="未来30天游客量趋势">
    <template #extra>
      <span>预测值（单位：万人）</span>
    </template>
    <div ref="chartRef" class="visitor-trend__chart"></div>
  </ScreenCard>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import type { EChartsOption } from 'echarts'
import ScreenCard from '@/components/screen-card/index.vue'
import { useEcharts } from '@/composables/useEcharts'

defineOptions({
  name: 'VisitorTrend'
})

const trendValue = [
  1.2, 1.5, 1.4, 1.8, 1.6, 1.5, 1.9, 2.4, 2.2, 1.8,
  1.6, 1.7, 2.1, 2.7, 2.5, 2.0, 1.9, 2.0, 2.4, 2.9,
  2.7, 2.2, 2.0, 2.1, 2.5, 3.0, 2.8, 2.4, 2.2, 2.3
]

const baseDate = new Date(2025, 4, 17)

const axisLabels = Array.from({ length: 30 }, (_, index) => {
  const date = new Date(baseDate)
  date.setDate(baseDate.getDate() + index)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${month}/${day}`
})

const { chartRef, initChart } = useEcharts()

const getOption = (): EChartsOption => ({
  tooltip: {
    trigger: 'axis',
    confine: true,
    axisPointer: {
      type: 'line',
      lineStyle: { color: 'rgba(124, 97, 108, 0.3)' }
    },
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderColor: '#cdb4db',
    textStyle: { color: '#7c616c', fontSize: 12 },
    formatter: (params: unknown) => {
      const list = params as { axisValue?: string; value?: number }[]
      const first = list[0]
      if (!first) return ''
      return `${first.axisValue ?? ''}<br/>预测游客量：${first.value ?? 0} 万人`
    }
  },
  grid: {
    top: '6%',
    right: '2%',
    bottom: '6%',
    left: '2%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: axisLabels,
    axisLine: { lineStyle: { color: 'rgba(124, 97, 108, 0.2)' } },
    axisTick: { show: false },
    axisLabel: { color: '#9d8a94', fontSize: 10, interval: 1 }
  },
  yAxis: {
    type: 'value',
    name: '万人',
    nameTextStyle: { color: '#9d8a94', fontSize: 10, padding: [0, 0, 0, -10] },
    axisLabel: { color: '#9d8a94', fontSize: 10 },
    splitLine: {
      lineStyle: { color: 'rgba(124, 97, 108, 0.1)', type: 'dashed' }
    }
  },
  series: [
    {
      name: '游客量',
      type: 'line',
      smooth: true,
      showSymbol: false,
      symbolSize: 6,
      data: trendValue,
      lineStyle: {
        width: 2.4,
        color: '#b185a7',
        shadowBlur: 12,
        shadowColor: 'rgba(177, 133, 167, 0.35)'
      },
      itemStyle: { color: '#b185a7' },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(205, 180, 219, 0.55)' },
            { offset: 1, color: 'rgba(234, 253, 248, 0.05)' }
          ]
        }
      },
      markPoint: {
        symbol: 'circle',
        symbolSize: 8,
        itemStyle: {
          color: '#f19bbb',
          borderColor: '#ffffff',
          borderWidth: 2
        },
        label: {
          show: true,
          position: 'top',
          color: '#7c616c',
          fontSize: 10,
          formatter: '{c} 万'
        },
        data: [{ type: 'max', name: '峰值' }]
      }
    }
  ]
})

onMounted(() => {
  initChart(getOption())
})
</script>

<style scoped lang="scss">
.visitor-trend__chart {
  width: 100%;
  height: 100%;
}
</style>