<template>
  <ScreenCard title="热门景区排行">
    <template #extra>
      <span>近 30 天预约</span>
    </template>
    <div class="scenic-rank">
      <div class="scenic-rank__head">
        <span>排名</span>
        <span>景区</span>
        <span class="is-center">预约热度</span>
        <span class="is-right">预约数量</span>
      </div>
      <div class="scenic-rank__list">
        <div v-for="(item, index) in rankList" :key="item.name" class="rank-item">
          <span class="rank-item__no" :class="`is-no${index + 1}`">
            NO.{{ index + 1 }}
          </span>
          <span class="rank-item__name">
            <el-icon>
              <Location />
            </el-icon>
            {{ item.name }}
          </span>
          <div class="rank-item__bar">
            <PillBar :percent="item.percent" :color="item.color" height="0.55vw" :duration="1600"
              :delay="index * 120" />
          </div>
          <span class="rank-item__value">{{ item.value.toFixed(2) }}w</span>
        </div>
      </div>
    </div>
  </ScreenCard>
</template>

<script setup lang="ts">
import { Location } from '@element-plus/icons-vue'
import ScreenCard from '@/components/screen-card/index.vue'
import PillBar from '@/components/pill-bar/index.vue'

defineOptions({
  name: 'ScenicRank'
})

const maxValue = 8

const baseRank = [
  { name: '峨眉山', value: 8.0, color: '#ffc8dd' },
  { name: '九寨沟', value: 6.8, color: '#e6b8d3' },
  { name: '千岛湖', value: 5.6, color: '#cdb4db' },
  { name: '黄山', value: 4.4, color: '#bde0fe' },
  { name: '西湖', value: 3.2, color: '#a9cde8' }
]

const rankList = baseRank.map((item) => ({
  ...item,
  percent: Math.round((item.value / maxValue) * 100)
}))
</script>

<style scoped lang="scss">
.scenic-rank {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;

  &__head {
    display: grid;
    flex: 0 0 auto;
    grid-template-columns: 3.2vw 5.5vw 1fr 3.4vw;
    align-items: center;
    gap: 0.4vw;
    padding: 0 0.3vw 0.5vh;
    border-bottom: 1px dashed rgb(124 97 108 / 16%);
    color: #9d8a94;
    font-size: 0.62vw;
    letter-spacing: 1px;

    .is-center {
      padding-left: 0.2vw;
    }

    .is-right {
      text-align: right;
    }
  }

  &__list {
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: space-around;
    min-height: 0;
    gap: 0.4vh;
  }
}

.rank-item {
  display: grid;
  grid-template-columns: 3.2vw 5.5vw 1fr 3.4vw;
  align-items: center;
  gap: 0.4vw;
  padding: 0.4vh 0.3vw;
  border-radius: 8px;
  transition: background 0.3s ease;

  &:hover {
    background: rgb(189 224 254 / 18%);
  }

  &__no {
    color: #7c616c;
    font-size: 0.64vw;
    font-weight: 700;
    letter-spacing: 0.5px;

    &.is-no1 {
      color: #d98aa8;
    }

    &.is-no2 {
      color: #b185a7;
    }

    &.is-no3 {
      color: #7fa9c9;
    }
  }

  &__name {
    display: flex;
    align-items: center;
    gap: 0.2vw;
    color: #7c616c;
    font-size: 0.72vw;
    white-space: nowrap;

    .el-icon {
      color: #bcabae;
      font-size: 0.8vw;
    }
  }

  &__bar {
    min-width: 0;
  }

  &__value {
    color: #7c616c;
    font-size: 0.66vw;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: right;
  }
}
</style>