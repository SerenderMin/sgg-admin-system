import { onBeforeUnmount, shallowRef } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'

type EChartsInstance = ReturnType<typeof echarts.init>

export const useEcharts = () => {
  const chartRef = shallowRef<HTMLDivElement | undefined>(undefined)
  const chartInstance = shallowRef<EChartsInstance | undefined>(undefined)

  let observer: ResizeObserver | null = null

  const initChart = (option: EChartsOption) => {
    const el = chartRef.value
    if (!el) return
    chartInstance.value = echarts.init(el)
    chartInstance.value.setOption(option)
    observer = new ResizeObserver(() => {
      chartInstance.value?.resize()
    })
    observer.observe(el)
  }

  const updateChart = (option: EChartsOption) => {
    chartInstance.value?.setOption(option)
  }

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
    chartInstance.value?.dispose()
    chartInstance.value = undefined
  })

  return { chartRef, chartInstance, initChart, updateChart }
}