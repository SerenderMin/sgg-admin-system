<template>
  <div class="leftbar-container">
    <el-icon @click="toggleFold" class="expand">
      <Expand v-if="!FoldStore.isExpand" />
      <Fold v-else />
    </el-icon>
    <el-breadcrumb :separator-icon="ArrowRight">
      <!-- <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>用户管理</el-breadcrumb-item> -->
      <el-breadcrumb-item v-for="(item, index) in breadList" :key="item.path"
        :to="index < breadList.length - 1 ? { path: item.path } : undefined" @click="getMsg(item.path)">
        <el-icon>
          <component :is="item.meta.icon" />
        </el-icon>
        <span>{{ item.meta.title }}</span>
      </el-breadcrumb-item>
    </el-breadcrumb>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router';
import { useFoldStore } from '@/store/useControlFold';
import { Expand, Fold, ArrowRight } from '@element-plus/icons-vue';

defineOptions({
  name: 'LeftBar'
})

const $route = useRoute()

const FoldStore = useFoldStore()
function toggleFold() {
  FoldStore.isExpand = !FoldStore.isExpand
}

const breadList = computed(() => {
  return $route.matched.filter((record) => {
    return record.path !== '/' && record.meta?.title
  })
})

function getMsg(Msg: string) {
  console.log(Msg)
}
</script>

<style scoped lang="scss">
// 样式
.leftbar-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 100%;
  gap: 1.5vw;

  .expand {
    color: var(--el-text-color-primary);
    fill: #7C616C;
  }

  :deep(.el-breadcrumb__inner) {
    display: inline-flex;
    align-items: center;
    gap: 0.5vw;

    &.is-link {
      --el-transition-color: #7C616C;

      color: var(--el-text-color-regular);
      font-weight: 600;

      // color: var(--el-transition-color);
    }

    &.is-link:hover {
      color: var(--el-transition-color);
    }
  }
}
</style>