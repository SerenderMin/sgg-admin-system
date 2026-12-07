<template>
  <RouterView v-if="isFullScreen"></RouterView>
  <div class="layout-container" v-else>
    <div class="layout-slider" :class="{ 'is-expand': foldStore.isExpand }">
      <Logo></Logo>
      <el-menu :router="true" :default-active="route.path" :collapse="foldStore.isExpand">
        <MenuList v-for="item in routes.menuList" :key="item.path" :item="item">
          <!-- <template v-for="">
          </template> -->
        </MenuList>
      </el-menu>
    </div>
    <div class="layout-tablebar" :class="{ 'is-expand': foldStore.isExpand }">
      <TableBar></TableBar>
    </div>
    <div class="layout-main" :class="{ 'is-expand': foldStore.isExpand }">
      <!-- <p style="height: 50px; background-color: #EAFDF8;">正文区</p> -->
      <Main></Main>
    </div>
  </div>
</template>

<!-- :collapse="true" -->

<script setup lang="ts">
import { computed } from 'vue';
import Logo from './logo/index.vue'
import { useRoute } from 'vue-router'
import { useRoutes } from '@/store/useRoutes';
import MenuList from '@/components/MenuList.vue'
import Main from '@/views/MainView.vue'
import TableBar from '@/layout/tablebar/TableBar.vue'
import { useFoldStore } from '@/store/useControlFold/index.ts';

defineOptions({
  name: 'LayoutContainer'
})

const route = useRoute()
const routes = useRoutes()
const isFullScreen = computed(() => {
  return route.meta.fullScreen === true
})

const foldStore = useFoldStore()
</script>

<style scoped lang="scss">
// 样式
.layout-container {
  position: relative;
  width: 100%;
  height: 100vh;

  .layout-slider {
    display: flex;
    flex-direction: column;
    width: $aside-bar-width;
    height: 100vh;
    background-color: #7C616C;

    &.is-expand {
      // width: 64px;
      width: $min-sider-bar-width;
      transition: all 0.5s ease;
    }

    :deep(.el-menu) {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      border-right: none;

      --el-menu-bg-color: #7C616C;
      --el-menu-text-color: #EAFDF8;
      --el-menu-active-color: #DDCAD9;

      // --el-menu-hover-bg-color: #C3A29E;
      --el-menu-hover-bg-color: #B185A7;
      --el-menu-hover-text-color: #FFF4E9;

      &::-webkit-scrollbar {
        width: .5333vw;
      }

      &::-webkit-scrollbar-thumb {
        background-color: #DDCAD9;
        border-radius: 2px;
      }

      &::-webkit-scrollbar-track {
        background: transparent;
      }

      .el-menu-item.is-active {
        background-color: #BCABAE;
        color: #FFF4E9;
      }
    }
  }

  .layout-tablebar {
    position: fixed;
    top: 0;
    left: $aside-bar-width;
    width: calc(100% - $aside-bar-width);
    height: $table-bar-height;
    padding: 0 2vw;
    background-color: #DDCAD9;

    &.is-expand {
      // width: 64px;
      width: calc(100% - $min-sider-bar-width);
      left: $min-sider-bar-width;
      transition: all 0.5s ease;
    }
  }

  .layout-main {
    position: absolute;
    top: $table-bar-height;
    left: $aside-bar-width;
    width: calc(100% - $aside-bar-width);
    height: calc(100vh - $table-bar-height);
    overflow-y: auto;
    padding: 2vw;
    background-color: #EAFDF8;

    &.is-expand {
      // width: 64px;
      width: calc(100% - $min-sider-bar-width);
      left: $min-sider-bar-width;
      transition: all 0.5s ease;
    }

    &::-webkit-scrollbar {
      width: 8px;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #D1B1CB;
      border-radius: 4px;
    }

    &::-webkit-scrollbar-track {
      // background-color: rgb(123 169 255);
      background-color: transparent;
    }
  }
}
</style>