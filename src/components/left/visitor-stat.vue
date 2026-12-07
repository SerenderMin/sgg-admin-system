<template>
  <ScreenCard title="实时游客统计">
    <template #extra>
      <span class="total-tip">可预约总量 <b>200000</b> 人</span>
    </template>
    <div class="visitor-stat">
      <div class="visitor-stat__count">
        <span class="visitor-stat__label">平台累计游客</span>
        <div class="visitor-stat__number">
          <span v-for="(item, index) in digits" :key="index" class="digit">{{ item }}</span>
          <span class="unit">人</span>
        </div>
      </div>
      <div class="visitor-stat__chart">
        <div ref="chartRef" class="chart"></div>
        <div class="visitor-stat__rate">
          <span class="rate-value">{{ bookedRate }}%</span>
          <span class="rate-label">预约率</span>
        </div>
      </div>
      <div class="visitor-stat__footer">
        <div class="footer-item">
          <span class="footer-item__value">{{ bookedVisitors }}</span>
          <span class="footer-item__label">已预约人数</span>
        </div>
        <div class="footer-item">
          <span class="footer-item__value">{{ totalBookable - bookedVisitors }}</span>
          <span class="footer-item__label">剩余预约名额</span>
        </div>
      </div>
    </div>
  </ScreenCard>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import type { EChartsOption } from 'echarts'
import ScreenCard from '@/components/screen-card/index.vue'
import { useEcharts } from '@/composables/useEcharts'

defineOptions({
  name: 'VisitorStat'
})

const totalVisitors = 216908

const totalBookable = 200000

const bookedVisitors = 108454

const bookedRate = Number(((bookedVisitors / totalBookable) * 100).toFixed(1))

const digits = computed(() => String(totalVisitors).split(''))

const { chartRef, initChart } = useEcharts()

const getOption = (): EChartsOption => ({
  series: [
    {
      type: 'gauge',
      startAngle: 215,
      endAngle: -35,
      min: 0,
      max: 100,
      radius: '80%',
      center: ['50%', '50%'],
      progress: {
        show: true,
        roundCap: true,
        width: 10,
        itemStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 1,
            y2: 1,
            colorStops: [
              { offset: 0, color: '#bde0fe' },
              { offset: 0.55, color: '#cdb4db' },
              { offset: 1, color: '#ffc8dd' }
            ]
          }
        }
      },
      axisLine: {
        lineStyle: {
          width: 10,
          color: [[1, 'rgba(124, 97, 108, 0.1)']]
        }
      },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: { show: false },
      pointer: { show: false },
      anchor: { show: false },
      title: { show: false },
      detail: { show: false },
      data: [{ value: bookedRate }]
    }
  ]
})

onMounted(() => {
  initChart(getOption())
})
</script>

<style scoped lang="scss">
.visitor-stat {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  gap: 0.4vh;

  &__count {
    display: flex;
    flex: 0 0 auto;
    flex-direction: column;
    align-items: center;
    gap: 0.4vh;
  }

  &__label {
    color: #9d8a94;
    font-size: 0.7vw;
    letter-spacing: 2px;
  }

  &__number {
    display: flex;
    align-items: flex-end;
    gap: 0.3vw;
  }

  &__chart {
    position: relative;
    flex: 1;
    min-height: 0;
  }

  &__footer {
    display: grid;
    flex: 0 0 auto;
    grid-template-columns: 1fr 1fr;
    gap: 0.6vw;
    padding-top: 0.6vh;
    border-top: 1px dashed rgb(124 97 108 / 16%);
  }
}

.total-tip {
  b {
    color: #7c616c;
    font-size: 0.85vw;
    font-weight: 600;
  }
}

.digit {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.1vw;
  height: 2.9vw;
  border: 1px solid rgb(124 97 108 / 12%);
  border-radius: 8px;
  background: linear-gradient(180deg,
      rgb(189 224 254 / 55%),
      rgb(255 255 255 / 85%));
  box-shadow: inset 0 -2px 6px rgb(205 180 219 / 35%);
  color: #7c616c;
  font-size: 1.55vw;
  font-weight: 700;
}

.unit {
  margin-bottom: 0.35vw;
  margin-left: 0.2vw;
  color: #9d8a94;
  font-size: 0.85vw;
}

.chart {
  width: 100%;
  height: 100%;
}

.visitor-stat__rate {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3vh;
  pointer-events: none;
  transform: translate(-50%, -50%);
}

.rate-value {
  color: #7c616c;
  font-size: clamp(16px, 1.4vw, 30px);
  font-weight: 700;
  line-height: 1;
}

.rate-label {
  color: #9d8a94;
  font-size: clamp(9px, 0.68vw, 13px);
  letter-spacing: 1px;
}

.footer-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;

  &__value {
    color: #7c616c;
    font-size: 0.95vw;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  &__label {
    color: #9d8a94;
    font-size: 0.65vw;
  }
}
</style>