<template>
  <div class="left-container">
    <VisitorStat />
    <GenderRatio />
    <AgeRatio />
  </div>
</template>

<script setup lang="ts">
import VisitorStat from '@/components/left/visitor-stat.vue'
import GenderRatio from '@/components/left/gender-ratio.vue'
import AgeRatio from '@/components/left/age-ratio.vue'

defineOptions({
  name: 'DataScreenLeft'
})
</script>

<style scoped lang="scss">
.left-container {
  display: grid;
  grid-template-rows: 1.15fr 0.85fr 1fr;
  gap: 1vw;
  height: 100%;
  min-height: 0;
}
</style>