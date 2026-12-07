<template>
  <ScreenCard title="景区实时客流量">
    <template #extra>
      <span class="map-live">
        <i class="map-live__dot"></i>
        数据实时更新
      </span>
    </template>
    <div class="visitor-map">
      <div class="visitor-map__summary">
        <span class="visitor-map__summary-title">平台流量趋势（单位：人次）</span>
        <div class="visitor-map__summary-list">
          <div v-for="item in summaryList" :key="item.label" class="summary-item">
            <span class="summary-item__value">{{ item.value }}</span>
            <span class="summary-item__label">{{ item.label }}</span>
            <span class="summary-item__rate" :class="item.trend === 'up' ? 'is-up' : 'is-down'">
              <el-icon>
                <component :is="item.trend === 'up' ? ArrowUp : ArrowDown" />
              </el-icon>
              {{ item.rate }}
            </span>
          </div>
        </div>
      </div>
      <div ref="chartRef" class="visitor-map__chart"></div>
      <div class="visitor-map__legend">
        <span><i class="legend-dot is-route"></i>热门航线</span>
        <span><i class="legend-dot is-spot"></i>景区节点</span>
      </div>
      <div v-if="isLoading" class="visitor-map__mask">地图数据加载中...</div>
      <div v-else-if="isError" class="visitor-map__mask">
        <el-icon>
          <WarningFilled />
        </el-icon>
        <span>地图加载失败，请检查网络后刷新重试</span>
      </div>
    </div>
  </ScreenCard>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import { ArrowDown, ArrowUp, WarningFilled } from '@element-plus/icons-vue'
import ScreenCard from '@/components/screen-card/index.vue'
import { useEcharts } from '@/composables/useEcharts'

defineOptions({
  name: 'VisitorMap'
})

const MAP_NAME = 'chinaTourism'

const MAP_URL = 'https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json'

const HUB_COORD: number[] = [108.948, 34.263]

const summaryList = [
  { label: '今日访问', value: '128640', rate: '12.6%', trend: 'up' },
  { label: '实时在线', value: '24318', rate: '8.4%', trend: 'up' },
  { label: '预约转化率', value: '68.2%', rate: '1.2%', trend: 'down' }
]

const routeCities = [
  { name: '北京', coord: [116.405, 39.905] },
  { name: '上海', coord: [121.473, 31.232] },
  { name: '广州', coord: [113.281, 23.125] },
  { name: '成都', coord: [104.066, 30.659] },
  { name: '哈尔滨', coord: [126.642, 45.757] },
  { name: '乌鲁木齐', coord: [87.618, 43.793] },
  { name: '拉萨', coord: [91.132, 29.66] },
  { name: '昆明', coord: [102.712, 25.041] },
  { name: '三亚', coord: [109.508, 18.248] }
]

const flightRoutes = routeCities.map((city) => ({
  name: `${city.name} → 西安`,
  coords: [city.coord, HUB_COORD]
}))

const scenicSpots = [
  { name: '故宫', value: [116.397, 39.918, 3260] },
  { name: '长白山', value: [128.06, 42.0, 1520] },
  { name: '九寨沟', value: [103.92, 33.26, 2180] },
  { name: '张家界', value: [110.48, 29.13, 1960] },
  { name: '黄山', value: [118.17, 30.13, 2410] },
  { name: '峨眉山', value: [103.33, 29.6, 2680] },
  { name: '洱海', value: [100.19, 25.77, 2230] },
  { name: '鼓浪屿', value: [118.07, 24.45, 1740] },
  { name: '布达拉宫', value: [91.12, 29.66, 1310] },
  { name: '亚龙湾', value: [109.64, 18.22, 1880] }
]

const hubSpot = {
  name: '西安集散中心',
  value: [108.948, 34.263, 5120]
}

const isLoading = ref<boolean>(true)

const isError = ref<boolean>(false)

const { chartRef, initChart } = useEcharts()

const getOption = (): EChartsOption => ({
  tooltip: {
    trigger: 'item',
    confine: true,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderColor: '#cdb4db',
    padding: [8, 12],
    textStyle: { color: '#7c616c', fontSize: 12 },
    formatter: (params: unknown) => {
      const item = params as {
        seriesType?: string
        name?: string
        value?: number[]
      }
      if (item.seriesType === 'effectScatter') {
        return `${item.name ?? ''}<br/>实时客流：${item.value?.[2] ?? 0} 人次`
      }
      if (item.seriesType === 'lines') {
        return `${item.name ?? ''}<br/>航线热度：高`
      }
      return item.name ?? ''
    }
  },
  geo: {
    map: MAP_NAME,
    roam: true,
    zoom: 1.1,
    center: [104.5, 36],
    top: '2%',
    right: '2%',
    bottom: '2%',
    left: '2%',
    scaleLimit: { min: 0.9, max: 3 },
    selectedMode: false,
    label: { show: false },
    itemStyle: {
      areaColor: '#f7ecf3',
      borderColor: '#c9afbf',
      borderWidth: 1,
      shadowBlur: 10,
      shadowColor: 'rgba(124, 97, 108, 0.18)'
    },
    emphasis: {
      label: { show: true, color: '#7c616c', fontSize: 11 },
      itemStyle: { areaColor: '#ffd9e6', borderColor: '#b185a7' }
    }
  },
  series: [
    {
      type: 'lines',
      name: '热门航线',
      coordinateSystem: 'geo',
      zlevel: 3,
      effect: {
        show: true,
        period: 4,
        trailLength: 0.35,
        symbol: 'arrow',
        symbolSize: 6,
        color: '#7c616c'
      },
      lineStyle: {
        color: '#b185a7',
        width: 1.1,
        opacity: 0.45,
        curveness: 0.22
      },
      data: flightRoutes
    },
    {
      type: 'effectScatter',
      name: '热门景区',
      coordinateSystem: 'geo',
      zlevel: 4,
      rippleEffect: { brushType: 'stroke', scale: 3.2, period: 4 },
      symbolSize: 8,
      itemStyle: {
        color: '#f19bbb',
        shadowBlur: 10,
        shadowColor: 'rgba(241, 155, 187, 0.8)'
      },
      label: {
        show: true,
        position: 'right',
        distance: 4,
        formatter: '{b}',
        color: '#7c616c',
        fontSize: 10
      },
      emphasis: { scale: 1.4 },
      data: scenicSpots
    },
    {
      type: 'effectScatter',
      name: '集散中心',
      coordinateSystem: 'geo',
      zlevel: 5,
      rippleEffect: { brushType: 'stroke', scale: 4, period: 5 },
      symbolSize: 13,
      itemStyle: {
        color: '#7c616c',
        shadowBlur: 14,
        shadowColor: 'rgba(124, 97, 108, 0.55)'
      },
      label: {
        show: true,
        position: 'bottom',
        distance: 6,
        formatter: '西安集散中心',
        color: '#7c616c',
        fontSize: 11,
        fontWeight: 600
      },
      data: [hubSpot]
    }
  ]
})

onMounted(async () => {
  try {
    const response = await fetch(MAP_URL)
    if (!response.ok) {
      throw new Error('地图数据请求失败')
    }
    const mapData = (await response.json()) as Parameters<
      typeof echarts.registerMap
    >[1]
    echarts.registerMap(MAP_NAME, mapData)
    initChart(getOption())
  } catch {
    isError.value = true
  } finally {
    isLoading.value = false
  }
})
</script>

<style scoped lang="scss">
.visitor-map {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;

  &__summary {
    display: flex;
    flex: 0 0 auto;
    align-self: center;
    align-items: center;
    gap: 1.2vw;
    max-width: 100%;
    padding: 0.35vw 0.9vw;
    border: 1px solid rgb(124 97 108 / 12%);
    border-radius: 999px;
    background: rgb(234 253 248 / 70%);
  }

  &__summary-title {
    color: #9d8a94;
    font-size: 0.68vw;
    letter-spacing: 1px;
    white-space: nowrap;
  }

  &__summary-list {
    display: flex;
    align-items: center;
    gap: 1.1vw;
  }

  &__chart {
    flex: 1;
    min-height: 0;
    width: 100%;
  }

  &__legend {
    position: absolute;
    right: 0.2vw;
    bottom: 0;
    display: flex;
    align-items: center;
    gap: 0.8vw;
    padding: 0.4vh 0.6vw;
    border-radius: 8px;
    background: rgb(255 255 255 / 60%);
    color: #9d8a94;
    font-size: 0.62vw;

    span {
      display: flex;
      align-items: center;
      gap: 0.25vw;
    }
  }

  &__mask {
    position: absolute;
    inset: 0;
    z-index: 3;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4vw;
    background: rgb(255 255 255 / 55%);
    color: #9d8a94;
    font-size: 0.8vw;
    backdrop-filter: blur(2px);
  }
}

.summary-item {
  display: flex;
  align-items: baseline;
  gap: 0.2vw;
  color: #9d8a94;
  font-size: 0.62vw;

  &__value {
    color: #7c616c;
    font-size: 0.95vw;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  &__rate {
    display: flex;
    align-items: center;
    gap: 1px;
    margin-left: 0.15vw;
    font-size: 0.6vw;

    &.is-up {
      color: #4f9c8a;
    }

    &.is-down {
      color: #c98aa8;
    }

    .el-icon {
      font-size: 0.7vw;
    }
  }
}

.map-live {
  display: flex;
  align-items: center;
  gap: 0.3vw;

  &__dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #6fbfa8;
    animation: live-pulse 1.8s infinite;
  }
}

.legend-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;

  &.is-route {
    background: #b185a7;
  }

  &.is-spot {
    background: #f19bbb;
  }
}

@keyframes live-pulse {
  0% {
    box-shadow: 0 0 0 0 rgb(111 191 168 / 70%);
  }

  70% {
    box-shadow: 0 0 0 6px rgb(111 191 168 / 0%);
  }

  100% {
    box-shadow: 0 0 0 0 rgb(111 191 168 / 0%);
  }
}
</style>