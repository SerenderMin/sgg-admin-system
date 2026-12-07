<template>
  <div class="rightbar-container">
    <el-button :icon="Refresh" circle @click="settingStore.startRefresh" :loading="settingStore.loading"
      :disabled="settingStore.loading" />
    <el-button :icon="FullScreen" circle @click="getFullScreen" />
    <el-button :icon="Setting" circle />
    <div class="rightbar-user">
      <img :src="userStore.avatar || undefined" alt="avatar">
      <el-dropdown>
        <span class="el-dropdown-link">
          {{ userStore.username }}<el-icon class="el-icon--right"><arrow-down /></el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

import { Refresh, FullScreen, Setting } from '@element-plus/icons-vue'

import { useUserStore } from '@/store/useUser';

import { useSettingStore } from '@/store/useLayoutSetting';

import { ArrowDown } from '@element-plus/icons-vue';

defineOptions({
  name: 'RightBar'
})

const $router = useRouter()

const settingStore = useSettingStore()

const userStore = useUserStore()

const getFullScreen = async () => {
  let isFull = document.fullscreenElement
  if (!isFull) {
    await document.documentElement.requestFullscreen()
  } else {
    await document.exitFullscreen()
  }
}

const logout = async () => {
  await userStore.userLogout()
  await $router.push('/login')
}

</script>

<style scoped lang="scss">
// 样式
.rightbar-container {
  display: flex;
  align-items: center;
  height: 100%;

  button {
    --el-button-bg-color: #DDCAD9;
    --el-button-text-color: #7C616C;
    --el-button-border-color: #7C616C;
    --el-button-hover-bg-color: #F7EBFD;
    --el-button-hover-text-color: #7C616C;
    --el-button-hover-border-color: #7C616C;
    --el-button-active-bg-color: #F6F2FF;
    --el-button-active-border-color: #F6F2FF;

    // :deep(.el-icon) {
    //   font-weight: 800;
    //   color: #000;
    // }
  }

  .el-dropdown {
    vertical-align: baseline;

    &:where(:focus-visible) {
      outline: none;
    }
  }

  .rightbar-user {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-left: 12px;
  }

  img {
    display: block;
    width: 32px;
    height: 32px;
    border: 1px solid #7C616C;
    border-radius: 16px;
  }

  .el-dropdown-link {
    display: inline-flex;
    align-items: center;
    line-height: 1;
    cursor: pointer;
  }
}
</style>