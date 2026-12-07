<template>
  <div id="login-container" class="login-container">
    <el-splitter>
      <el-splitter-panel :resizable="resizable" size="70%">
        <div class="demo-panel">
          <!-- 左上角点阵区域 -->
          <div class="dots-overlay"></div>
        </div>
      </el-splitter-panel>
      <el-splitter-panel :min="200">
        <div class="demo-panel">
          <PhoneMockup></PhoneMockup>
        </div>
      </el-splitter-panel>
    </el-splitter>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import PhoneMockup from '@/components/Phone.vue'

defineOptions({
  name: 'LoginPage'
})

const resizable = ref(false)
</script>

<style scoped lang="scss">
:deep(.el-splitter-bar) {
  display: none !important;
}

.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100vh;
  background: url('@/assets/images/login_background.jpg') no-repeat;
  background-position: bottom;
  background-size: cover;

  :deep(.el-splitter) {
    height: 100%;
  }
}

.demo-panel {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative; /* 为点阵遮罩提供定位基准 */
}

/* ---------- 左上角点阵渐变遮罩 ---------- */
.dots-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 50%;        /* 覆盖左侧约一半宽度 */
  height: 60%;       /* 覆盖上半部分 */
  pointer-events: none; /* 不阻挡下方交互 */
  z-index: 1;

  /* 用径向渐变生成规则点阵 */
  background-image: radial-gradient(
    circle,
    rgb(255 255 255 / 50%) 5px,   /* 点的半径 */
    transparent 5px               /* 点外透明 */
  );
  background-size: 20px 20px;       /* 点与点的间距，越大越稀疏 */

  /* 从左上角向右下方渐变淡出，自然融入背景 */
  mask-image: linear-gradient(
    135deg,
    rgb(0 0 0 / 100%) 0%,
    rgb(0 0 0 / 25%) 35%,
    transparent 100%
  );
}
</style>