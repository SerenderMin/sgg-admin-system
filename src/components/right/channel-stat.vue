<template>
  <ScreenCard title="预约渠道数据统计">
    <template #extra>
      <span>按渠道占比</span>
    </template>
    <div class="channel-stat">
      <div ref="chartRef" class="channel-stat__chart"></div>
      <div class="channel-stat__center">
        <span class="channel-stat__value">12.86w</span>
        <span class="channel-stat__label">预约总量</span>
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
  name: 'ChannelStat'
})

const channelData = [
  { name: '携程旅行网', value: 40, color: '#bde0fe' },
  { name: '同程旅行', value: 25, color: '#ffc8dd' },
  { name: '飞猪旅行', value: 20, color: '#cdb4db' },
  { name: '美团', value: 15, color: '#bcabae' }
]

const getPercent = (name: string) => {
  return channelData.find((item) => item.name === name)?.value ?? 0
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
    itemGap: 10,
    formatter: (name: string) => `${name}  ${getPercent(name)}%`,
    textStyle: { color: '#7c616c', fontSize: 10 }
  },
  series: [
    {
      type: 'pie',
      radius: ['44%', '68%'],
      center: ['36%', '52%'],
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
      data: channelData.map((item) => ({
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
.channel-stat {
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
    left: 36%;
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: none;
    transform: translate(-50%, -50%);
  }

  &__value {
    color: #7c616c;
    font-size: 1.1vw;
    font-weight: 700;
  }

  &__label {
    color: #9d8a94;
    font-size: 0.62vw;
  }
}
</style>