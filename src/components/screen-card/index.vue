<template>
  <section class="screen-card">
    <header class="screen-card__header">
      <span class="screen-card__mark"></span>
      <h3 class="screen-card__title">{{ title }}</h3>
      <div class="screen-card__extra">
        <slot name="extra"></slot>
      </div>
    </header>
    <div class="screen-card__body">
      <slot></slot>
    </div>
  </section>
</template>

<script setup lang="ts">
defineOptions({
  name: 'ScreenCard'
})

defineProps<{
  title: string
}>()
</script>

<style scoped lang="scss">
.screen-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  padding: 0.8vw 1vw;
  overflow: hidden;
  border: 1px solid rgb(124 97 108 / 14%);
  border-radius: 14px;
  background: rgb(255 255 255 / 68%);
  box-shadow: 0 8px 26px rgb(124 97 108 / 8%);
  backdrop-filter: blur(8px);

  &__header {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    gap: 0.55vw;
  }

  &__mark {
    width: 4px;
    height: 1vw;
    border-radius: 4px;
    background: linear-gradient(180deg, #bde0fe 0%, #cdb4db 60%, #ffc8dd 100%);
  }

  &__title {
    margin: 0;
    color: var(--screen-text, #7c616c);
    font-size: 1vw;
    font-weight: 600;
    letter-spacing: 1px;
  }

  &__extra {
    display: flex;
    align-items: center;
    gap: 0.5vw;
    margin-left: auto;
    color: var(--screen-text-light, #9d8a94);
    font-size: 0.75vw;
  }

  &__body {
    flex: 1;
    min-height: 0;
    padding-top: 0.6vw;
  }
}
</style>