<template>
  <div class="home-container">
    <el-card style="width: 100%;" shadow="always">
      <div class="flex-card">
        <img :src="imgSource" alt="avatar">
        <h3 class="welcome"><span>{{ msg }}</span>，<span>{{ userStore.username }}</span></h3>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useUserStore } from '@/store/useUser';
import { getTime } from '@/composables/useTime'
defineOptions({
  name: 'HomePage'
})

const userStore = useUserStore()

const { now, divideTime } = getTime(1000)

const imgSource = ref<string>('')

const username = ref<string>('')

let msg: string = computed(() => {
  return divideTime(now.value.getHours())
})

onMounted(() => {
  imgSource.value = userStore.avatar ?? ''
  username.value = userStore.username ?? ''
})
</script>

<style scoped lang="scss">
// 样式
.home-container {
  .flex-card {
    display: flex;
    align-items: center;
  }

  img {
    width: 100px;
    clip-path: circle(closest-side);
  }
}
</style>