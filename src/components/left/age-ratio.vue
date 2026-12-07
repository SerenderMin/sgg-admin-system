<template>
  <ScreenCard title="年龄比例">
    <template #extra>
      <span>本月客群画像</span>
    </template>
    <div class="age-ratio">
      <div ref="chartRef" class="age-ratio__chart"></div>
      <div class="age-ratio__center">
        <span class="age-ratio__value">24%</span>
        <span class="age-ratio__label">30-40岁</span>
      </div>
    </div>
  </ScreenCard>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import type { EChartsOption } from 'echarts'
import ScreenCard from '@/components/screen-card/index.vue'
import { useEcharts } from '@/composables/useEcharts'

defineOptions({
  name: 'AgeRatio'
})

const ageData = [
  { name: '10岁以下', value: 16, color: '#ffc8dd' },
  { name: '10-18岁', value: 8, color: '#f6b6d0' },
  { name: '18-30岁', value: 12, color: '#cdb4db' },
  { name: '30-40岁', value: 24, color: '#bde0fe' },
  { name: '40-60岁', value: 20, color: '#9fc9ec' },
  { name: '60岁以上', value: 20, color: '#bcabae' }
]

const getPercent = (name: string) => {
  return ageData.find((item) => item.name === name)?.value ?? 0
}

const { chartRef, initChart } = useEcharts()

const getOption = (): EChartsOption => ({
  tooltip: {
    trigger: 'item',
    confine: true,
    formatter: '{b}：{c}% ({d}%)',
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderColor: '#cdb4db',
    textStyle: { color: '#7c616c', fontSize: 12 }
  },
  legend: {
    orient: 'vertical',
    right: '2%',
    top: 'center',
    icon: 'circle',
    itemWidth: 8,
    itemHeight: 8,
    itemGap: 9,
    formatter: (name: string) => `${name}  ${getPercent(name)}%`,
    textStyle: { color: '#7c616c', fontSize: 11 }
  },
  series: [
    {
      type: 'pie',
      radius: ['46%', '70%'],
      center: ['35%', '52%'],
      avoidLabelOverlap: true,
      itemStyle: {
        borderColor: 'rgba(255, 255, 255, 0.9)',
        borderWidth: 3,
        borderRadius: 4
      },
      label: { show: false },
      labelLine: { show: false },
      emphasis: {
        scale: true,
        scaleSize: 6,
        itemStyle: {
          shadowBlur: 12,
          shadowColor: 'rgba(124, 97, 108, 0.25)'
        }
      },
      data: ageData.map((item) => ({
        name: item.name,
        value: item.value,
        itemStyle: { color: item.color }
      }))
    }
  ]
})

onMounted(() => {
  initChart(getOption())
})
</script>

<style scoped lang="scss">
.age-ratio {
  position: relative;
  height: 100%;
  min-height: 0;

  &__chart {
    width: 100%;
    height: 100%;
  }

  &__center {
    position: absolute;
    top: 52%;
    left: 35%;
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: none;
    transform: translate(-50%, -50%);
  }

  &__value {
    color: #7c616c;
    font-size: 1.15vw;
    font-weight: 700;
  }

  &__label {
    color: #9d8a94;
    font-size: 0.62vw;
  }
}
</style>