<template>
  <el-menu-item :index="fullPath" v-if="!item.children?.length" :key="fullPath">
    <el-icon>
      <component :is="item.meta?.icon"></component>
    </el-icon>
    <span>{{ item.meta?.title }}</span>
  </el-menu-item>
  <el-menu-item :index="onlyChild" v-else-if="item.children.length === 1">
    <el-icon>
      <component :is="item.children[0].meta?.icon"></component>
    </el-icon>
    <span>{{ item.children[0].meta?.title }}</span>
  </el-menu-item>
  <el-sub-menu :index="fullPath" v-else>
    <template #title>
      <el-icon>
        <component :is="item.meta?.icon"></component>
      </el-icon>
      <span>{{ item.meta?.title }}</span>
    </template>
    <MenuList v-for="child in item.children" :key="child.path" :item="child" :base-path="fullPath"></MenuList>
  </el-sub-menu>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { RouteRecordRaw } from 'vue-router';

defineOptions({
  name: 'MenuList'
})

const props = withDefaults(defineProps<{ item: RouteRecordRaw, basePath?: string }>(), { basePath: '' })

const fullPath = computed(() => {
  return props.item.path.startsWith('/') ? props.item.path : props.basePath + '/' + props.item.path
})

const onlyChild = computed(() => {
  const cPath = props.item.children ? props.item.children[0].path : ''
  return cPath.startsWith('/') ? fullPath.value + cPath : fullPath.value + '/' + cPath
})

</script>

<style scoped lang="scss">
// 样式
</style>