import { shallowRef, onMounted, onUnmounted } from 'vue'

function getNormalized(time: number) {
  return time > 9 ? `${time}` : 0 + `${time}`
}
function divideTime(time: number) {
  if (time < 10) return '下午好'
  if (time < 14) return '中午好'
  if (time < 18) return '下午好'
  return '晚上好'
}
export const getTime = (delay?: number) => {
  const now = shallowRef(new Date())

  let timer: ReturnType<typeof setInterval> | null = null

  if (!delay) { return }

  onMounted(() => {
    timer = setInterval(() => {
      now.value = new Date()
    }, delay)
  })

  onUnmounted(() => {
    if (timer) clearInterval(timer)
  })

  return { now, getNormalized, divideTime }
}