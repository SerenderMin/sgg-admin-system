<template>
  <div class="pill-bar" :style="{ height }">
    <div class="pill-bar__fill" :style="fillStyle"></div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({
  name: 'PillBar'
})

interface Props {
  percent: number
  color?: string
  height?: string
  duration?: number
  delay?: number
}

const props = withDefaults(defineProps<Props>(), {
  color: '#cdb4db',
  height: '12px',
  duration: 1200,
  delay: 0
})

const current = ref<number>(0)

let timer: ReturnType<typeof setTimeout> | null = null

const toRgba = (color: string, alpha: number) => {
  const value = color.replace('#', '')
  const red = parseInt(value.slice(0, 2), 16)
  const green = parseInt(value.slice(2, 4), 16)
  const blue = parseInt(value.slice(4, 6), 16)
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`
}

const targetPercent = computed(() => {
  return Math.min(100, Math.max(0, props.percent))
})

const fillStyle = computed(() => ({
  width: `${current.value}%`,
  background: `linear-gradient(90deg, ${toRgba(props.color, 0.35)} 0%, ${props.color} 100%)`,
  boxShadow: `0 0 8px ${toRgba(props.color, 0.45)}`,
  transitionDuration: `${props.duration}ms`
}))

const start = () => {
  current.value = targetPercent.value
}

onMounted(() => {
  timer = setTimeout(start, props.delay)
})

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})

watch(targetPercent, (value) => {
  current.value = value
})
</script>

<style scoped lang="scss">
.pill-bar {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 999px;
  background: rgb(124 97 108 / 8%);
  box-shadow: inset 0 1px 2px rgb(124 97 108 / 10%);

  &__fill {
    height: 100%;
    border-radius: 999px;
    transition-property: width;
    transition-timing-function: cubic-bezier(0.22, 0.61, 0.36, 1);
  }
}
</style>