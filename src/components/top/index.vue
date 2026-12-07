<template>
  <header class="top-header">
    <div class="top-header__side">
      <div class="nav-pill is-active">
        <el-icon>
          <Compass />
        </el-icon>
        <span>展馆</span>
      </div>
      <div class="nav-pill" @click="$route.push('/home')">
        <el-icon>
          <Guide />
        </el-icon>
        <span>回到首页</span>
      </div>
    </div>

    <div class="top-header__title">
      <span class="title-line"></span>
      <div class="title-main">
        <h1>智慧旅游可视化大数据展示平台</h1>
        <p>SMART TOURISM DATA VISUALIZATION PLATFORM</p>
      </div>
      <span class="title-line"></span>
    </div>

    <div class="top-header__side is-right">
      <div class="nav-pill">
        <el-icon>
          <TrendCharts />
        </el-icon>
        <span>统计报告</span>
      </div>
      <div class="clock">
        <el-icon>
          <Timer />
        </el-icon>
        <span>{{ dateText }}</span>
        <span class="clock__time">{{ timeText }}</span>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Compass, Guide, Timer, TrendCharts } from '@element-plus/icons-vue'
import { getTime } from '@/composables/useTime'

defineOptions({
  name: 'TopHeader'
})

const { now, getNormalized } = getTime(1000)

const $route = useRouter()

const dateText = computed(() => {
  return `${now.value.getFullYear()}年${now.value.getMonth() + 1}月${now.value.getDate()}日`
})

const timeText = computed(() => {
  return `${getNormalized(now.value.getHours())}:${getNormalized(now.value.getMinutes())}:${getNormalized(now.value.getSeconds())}`
})
</script>

<style scoped lang="scss">
.top-header {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  height: 100%;
  padding: 0 1.2vw;
  overflow: hidden;
  border: 1px solid rgb(124 97 108 / 12%);
  border-radius: 14px;
  background: linear-gradient(90deg,
      rgb(255 255 255 / 78%),
      rgb(255 255 255 / 45%) 50%,
      rgb(255 255 255 / 78%));
  box-shadow: 0 6px 22px rgb(124 97 108 / 7%);
  backdrop-filter: blur(8px);

  &::after {
    position: absolute;
    right: 6%;
    bottom: 0;
    left: 6%;
    height: 1px;
    background: linear-gradient(90deg,
        transparent,
        rgb(188 171 174 / 90%),
        transparent);
    content: '';
  }

  &__side {
    display: flex;
    align-items: center;
    gap: 0.7vw;
  }

  &__side.is-right {
    justify-content: flex-end;
  }

  &__title {
    display: flex;
    align-items: center;
    gap: 0.9vw;

    .title-line {
      width: 5vw;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgb(177 133 167 / 80%));
    }

    .title-line:last-child {
      background: linear-gradient(90deg, rgb(177 133 167 / 80%), transparent);
    }

    h1 {
      margin: 0;
      background: linear-gradient(90deg, #7c616c 0%, #b185a7 50%, #7c616c 100%);
      background-clip: text;
      color: transparent;
      font-size: 1.7vw;
      font-weight: 700;
      letter-spacing: 0.32vw;
      white-space: nowrap;
    }

    p {
      margin: 0.35vh 0 0;
      color: #b39fab;
      font-size: 0.55vw;
      letter-spacing: 0.22vw;
      text-align: center;
    }
  }
}

.nav-pill {
  display: flex;
  align-items: center;
  gap: 0.35vw;
  padding: 0.42vw 0.95vw;
  border: 1px solid rgb(124 97 108 / 15%);
  border-radius: 999px;
  background: rgb(255 255 255 / 50%);
  color: #7c616c;
  font-size: 0.8vw;
  cursor: pointer;
  transition: all 0.3s ease;

  .el-icon {
    font-size: 0.95vw;
  }

  &:hover {
    border-color: #cdb4db;
    background: rgb(205 180 219 / 20%);
  }

  &.is-active {
    border-color: rgb(124 97 108 / 18%);
    background: linear-gradient(135deg,
        rgb(189 224 254 / 80%),
        rgb(205 180 219 / 80%));
    box-shadow: 0 4px 14px rgb(205 180 219 / 45%);
  }
}

.clock {
  display: flex;
  align-items: center;
  gap: 0.35vw;
  padding: 0.42vw 0.9vw;
  border: 1px solid rgb(124 97 108 / 12%);
  border-radius: 999px;
  background: rgb(234 253 248 / 55%);
  color: #9d8a94;
  font-size: 0.72vw;
  white-space: nowrap;

  .el-icon {
    color: #b185a7;
    font-size: 0.9vw;
  }

  &__time {
    color: #7c616c;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.05vw;
  }
}
</style>