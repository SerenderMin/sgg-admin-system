<template>
  <div class="phone-mockup">
    <div class="phone">
      <!-- 屏幕（透明玻璃体） -->
      <div class="screen">
        <div class="wallpaper"></div>

        <!-- 状态栏 -->
        <div class="status-bar">
          <span class="status-time">{{ getNormalized(now?.getHours() ?? 0) }}:{{ getNormalized(now?.getMinutes() ?? 0)
          }}</span>
          <div class="status-right">
            <span class="signal"><i></i><i></i><i></i><i></i></span>
            <span class="battery"><b></b></span>
          </div>
        </div>

        <!-- 主内容区 -->
        <div class="app">
          <el-form :model="formData" ref="loginForm" :rules="rules">
            <el-form-item prop="username">
              <el-input v-model="formData.username" class="responsive-input" placeholder="Type something"
                :prefix-icon="User" />
            </el-form-item>
            <el-form-item prop="password">
              <el-input v-model="formData.password" class="responsive-input" autocomplete="off"
                placeholder="Type something" show-password :prefix-icon="EditPen">
                <template #password-icon="{ visible }">
                  <el-icon :size="16">
                    <Unlock v-if="visible" />
                    <Lock v-else />
                  </el-icon>
                </template>
              </el-input>
            </el-form-item>
          </el-form>
          <el-button round class="commit-button" @click="login" :loading="loading">登录</el-button>
        </div>

        <!-- Home 指示条 -->
        <div class="home-indicator"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import { getTime } from '@/composables/useTime'
import { User, EditPen, Unlock, Lock } from '@element-plus/icons-vue'
import { useUserStore } from '@/store/useUser'
import { ElNotification } from 'element-plus'
import 'element-plus/es/components/notification/style/css'
import type { FormRules, FormItemRule, FormInstance } from 'element-plus'

defineOptions({
  name: 'PhoneMockup'
})


const { now, getNormalized, divideTime } = getTime(1000)

const $router = useRouter()

const formData = reactive({
  username: '',
  password: ''
})

const loading = ref<boolean>(false)

const userStore = useUserStore()

const loginForm = useTemplateRef<FormInstance>('loginForm')

const validatePassword: FormItemRule['validator'] = (__rule, value, callback) => {
  if (!value) return callback(new Error('请输入密码'))
  if (value.length < 4 || value.length > 10) return callback(new Error('请输入4-10位的密码'))

  // let passwordScore: number = 0

  // if (/[0-9]/.test(value)) {
  //   passwordScore++
  // }
  // if (/[a-z]/.test(value)) {
  //   passwordScore++
  // }
  // if (/[A-Z]/.test(value)) {
  //   passwordScore++
  // }

  // if (passwordScore < 3) {
  //   return callback(new Error('密码需同时包含数字、小写字母和大写字母'))
  // }

  callback()
}

// function map<T, U>(arr:T[], fn: (x: T) => U): U[] {
//   return arr.map(fn)
// }

const rules: FormRules<typeof formData> = {
  username: [
    { required: true, message: '请键入密码', trigger: 'blur' },
    { pattern: /^[a-zA-Z][a-zA-Z0-9_]{3,7}$/, message: '请输入4-8个合法字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '密码不能为空', trigger: 'blur' },
    { validator: validatePassword, trigger: 'blur' }
  ]
}
async function login() {
  try {
    if (loading.value) return
    const isValid = await loginForm.value?.validate().catch(() => { return false })
    if (!isValid) return
    loading.value = true
    await userStore.userLogin(formData)
    await $router.push('/home')
    const title = divideTime(now.value.getHours()) || '登录成功'
    ElNotification({
      title: `${title}，欢迎${userStore.username}`,
      message: '欢迎来到首页',
      type: 'success',
      duration: 1000
    })

  } catch (e: unknown) {
    let errMsg = '账号或者用户名错误'
    if (e instanceof Error) {
      errMsg = e.message
    }
    ElNotification({
      title: '登录失败',
      message: errMsg,
      type: 'error',
      duration: 1000
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
.phone-mockup {
  width: min(90%, 40vw);
  height: min(90vh, 720px);
  max-width: 40vh;
  margin: 0 auto;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'PingFang SC',
    'Microsoft YaHei', sans-serif;
  -webkit-font-smoothing: antialiased;

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
}

/* ---------- 透明手机外壳 ---------- */
.phone {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 12% / 6%;
  background: rgb(255 255 255 / 3%);
  border: 1px solid rgb(255 255 255 / 20%);
  backdrop-filter: blur(10px);
  box-shadow:
    inset 0 0 20px rgb(255 255 255 / 10%),
    0 20px 50px rgb(0 0 0 / 30%);
  transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}

/* ---------- 屏幕内部 ---------- */
.screen {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  isolation: isolate;
}

/* ---------- 背景微光 ---------- */
.wallpaper {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: radial-gradient(120% 80% at 50% 0%,
      rgb(255 255 255 / 8%) 0%,
      transparent 60%);
}

/* ---------- 状态栏 ---------- */
.status-bar {
  position: relative;
  z-index: 5;
  flex: none;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 22px;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.3px;
  text-shadow: 0 1px 4px rgb(0 0 0 / 20%);
}

.status-right {
  display: flex;
  align-items: center;
  gap: 5px;
}

.signal {
  display: flex;
  align-items: flex-end;
  gap: 1.5px;
  height: 9px;

  i {
    width: 2.5px;
    background: #fff;
    border-radius: 1px;
    box-shadow: 0 1px 2px rgb(0 0 0 / 20%);

    &:nth-child(1) {
      height: 3px;
    }

    &:nth-child(2) {
      height: 5px;
    }

    &:nth-child(3) {
      height: 7px;
    }

    &:nth-child(4) {
      height: 9px;
    }
  }
}

.battery {
  position: relative;
  width: 20px;
  height: 10px;
  padding: 1.2px;
  border: 1.2px solid rgb(255 255 255 / 80%);
  border-radius: 3px;
  box-shadow: 0 1px 2px rgb(0 0 0 / 20%);

  &::after {
    content: '';
    position: absolute;
    right: -3.5px;
    top: 50%;
    transform: translateY(-50%);
    width: 2px;
    height: 4px;
    border-radius: 0 1px 1px 0;
    background: rgb(255 255 255 / 70%);
  }

  b {
    display: block;
    height: 100%;
    width: 70%;
    background: #fff;
    border-radius: 1.5px;
  }
}

/* ---------- 主内容区 ---------- */
.app {
  position: relative;
  z-index: 4;
  flex: 1;
  overflow: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  &::-webkit-scrollbar {
    display: none;
  }
}

/* ---------- 输入框：透明 + 文字聚焦高亮 + 仅下边框 ---------- */
.responsive-input {
  --el-input-bg-color: transparent;
  --el-input-border-color: transparent;
  --el-input-hover-border-color: transparent;
  --el-input-focus-border-color: transparent;
  --el-input-text-color: #fff;
  --el-input-placeholder-color: rgb(255 255 255 / 45%);
  --el-input-icon-color: rgb(255 255 255 / 55%);

  :deep(.el-input__wrapper) {
    background: transparent;
    box-shadow: none;
    padding: 0 12px 8px;

    /* 底部留空间给下边框 */
    border-radius: 0;
    transition: all 0.3s ease;

    /* 仅保留下边框，聚焦时高亮 */
    border-bottom: 1px solid rgb(255 255 255 / 25%);

    &:hover {
      border-bottom-color: rgb(255 255 255 / 40%);
    }

    &.is-focus {
      border-bottom-color: #fff;
    }
  }

  /* 修复1：聚焦时文字本身高亮（颜色变亮 + 微弱发光） */
  :deep(.el-input__inner) {
    color: rgb(255 255 255 / 75%);
    transition: all 0.3s ease;

    &::placeholder {
      color: rgb(255 255 255 / 45%);
    }

    &:focus {
      color: #fff;
      text-shadow: 0 0 8px rgb(255 255 255 / 40%);
    }
  }

  :deep(.el-input__prefix) {
    padding-right: 8px;
    color: rgb(255 255 255 / 65%);
  }
}

/* ---------- 按钮：降低透明度，更实 ---------- */
.commit-button {
  width: 100%;
  margin-top: 8px;

  /* 修复2：降低透明度，背景更实 */
  background: rgb(255 255 255 / 25%) !important;
  border: 1px solid rgb(255 255 255 / 40%) !important;
  box-shadow: inset 0 0 10px rgb(255 255 255 / 8%);
  backdrop-filter: blur(12px);
  color: #fff !important;

  &:hover,
  &:focus {
    background: rgb(255 255 255 / 35%) !important;
    border-color: rgb(255 255 255 / 55%) !important;
    box-shadow: inset 0 0 15px rgb(255 255 255 / 12%);
    color: #fff !important;
    outline: none;
  }

  &:active {
    background: rgb(255 255 255 / 20%) !important;
    transform: scale(0.98);
  }

  font-weight: 500;
  letter-spacing: 8px;
}

/* Home 指示条 */
.home-indicator {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 30%;
  height: 4px;
  background: rgb(255 255 255 / 30%);
  border-radius: 2px;
  z-index: 10;
}
</style>
