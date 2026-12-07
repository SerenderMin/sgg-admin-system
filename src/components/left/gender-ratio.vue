<template>
  <ScreenCard title="男女性别占比">
    <template #extra>
      <span>男性游客领先 20%</span>
    </template>
    <div class="gender-ratio">
      <div v-for="item in genderList" :key="item.name" class="gender-item">
        <div class="gender-item__head">
          <span class="gender-item__icon" :style="{ color: item.color, backgroundColor: item.bgColor }">
            <el-icon>
              <component :is="item.icon" />
            </el-icon>
          </span>
          <span class="gender-item__name">{{ item.name }}</span>
          <span class="gender-item__value" :style="{ color: item.color }">
            {{ item.percent }}%
          </span>
        </div>
        <PillBar :percent="item.percent" :color="item.color" height="0.7vw" />
      </div>
      <div class="gender-total">
        <div class="gender-total__item">
          <span class="gender-total__num">130145</span>
          <span class="gender-total__label">男性游客</span>
        </div>
        <div class="gender-total__line"></div>
        <div class="gender-total__item">
          <span class="gender-total__num">86763</span>
          <span class="gender-total__label">女性游客</span>
        </div>
      </div>
    </div>
  </ScreenCard>
</template>

<script setup lang="ts">
import { Female, Male } from '@element-plus/icons-vue'
import ScreenCard from '@/components/screen-card/index.vue'
import PillBar from '@/components/pill-bar/index.vue'

defineOptions({
  name: 'GenderRatio'
})

const genderList = [
  {
    name: '男士',
    percent: 60,
    color: '#8fbfe8',
    bgColor: 'rgba(189, 224, 254, 0.45)',
    icon: Male
  },
  {
    name: '女士',
    percent: 40,
    color: '#e98fb0',
    bgColor: 'rgba(255, 200, 221, 0.5)',
    icon: Female
  }
]
</script>

<style scoped lang="scss">
.gender-ratio {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  min-height: 0;
  gap: 1.3vh;
}

.gender-item {
  &__head {
    display: flex;
    align-items: center;
    gap: 0.4vw;
    margin-bottom: 0.5vh;
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.5vw;
    height: 1.5vw;
    border-radius: 6px;

    .el-icon {
      font-size: 0.9vw;
    }
  }

  &__name {
    color: #7c616c;
    font-size: 0.78vw;
  }

  &__value {
    margin-left: auto;
    font-size: 0.85vw;
    font-weight: 700;
  }
}

.gender-total {
  display: flex;
  align-items: center;
  margin-top: 0.8vh;
  padding: 0.8vh 0.6vw;
  border-radius: 10px;
  background: rgb(234 253 248 / 55%);

  &__item {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }

  &__num {
    color: #7c616c;
    font-size: 0.9vw;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  &__label {
    color: #9d8a94;
    font-size: 0.62vw;
  }

  &__line {
    width: 1px;
    height: 2.2vh;
    background: rgb(124 97 108 / 12%);
  }
}
</style>