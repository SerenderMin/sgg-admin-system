# vue3-ts-admin-template

基于 Vue 3 + TypeScript + Vite 的后台管理项目模板，内置工程化规范和常用工具链，clone 即可开发。

## ✨ 特性

- ⚡️ [Vite 8](https://vite.dev/) + [Vue 3](https://vuejs.org/)（`<script setup>`）+ TypeScript 6
- 🎨 [Element Plus](https://element-plus.org/) 组件按需自动导入（unplugin-auto-import / unplugin-vue-components）
- 🧩 [unplugin-icons](https://github.com/unplugin/unplugin-icons) 本地 SVG 图标
- 📦 axios 封装：统一响应结构、请求去重、Bearer Token 注入、401 无感刷新、错误提示
- 🎭 [vite-plugin-mock-pro](https://github.com/ws456999/vite-plugin-mock-pro) 本地接口 Mock
- 🗂 路径别名 `@` → `src`（Vite 与 TypeScript 已同步）
- 🎨 Sass 全局变量 / mixin 自动注入
- 🔍 ESLint 10（含 typescript-eslint 类型感知）+ Prettier + Stylelint 18
- 🐶 husky + commitlint：提交前 lint + 提交信息规范校验
- 🌍 多环境变量（`.env.development` / `.env.test` / `.env.production`）
- 📌 Node 版本锁定（`.nvmrc` + `engines`）

## 🚀 快速开始

### 环境要求

- Node.js >= 24（推荐 [nvm](https://github.com/nvm-sh/nvm) 管理）
- npm >= 11

### 安装与启动

```bash
git clone <你的仓库地址>
cd <项目目录>
nvm use          # 读取 .nvmrc 对齐 Node 版本
npm ci           # 严格按 package-lock.json 安装依赖
npm run dev      # 启动开发服务器（默认端口 3000）
```

> 首次 `npm ci` 会自动执行 husky 的 `prepare` 脚本，无需手动配置 git 钩子。

### 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 类型检查 + 构建生产包 |
| `npm run build:test` | 以 test 环境变量构建 |
| `npm run preview` | 预览构建产物 |
| `npm run lint` / `fix` | ESLint 检查 / 自动修复 |
| `npm run lint:style` / `fix:style` | Stylelint 检查 / 自动修复 |
| `npm run format` | Prettier 格式化 |

## 📁 目录结构

```
├── .husky/                  # git 钩子（pre-commit / commit-msg）
├── .vscode/                 # 编辑器推荐配置
├── mock/                    # 本地 Mock 接口
├── public/                  # 静态资源（favicon 等）
├── src/
│   ├── assets/icons/        # 本地 SVG 图标
│   ├── styles/              # 全局样式（reset / 变量 / 入口）
│   ├── utils/request.ts     # axios 封装（含 Token 刷新等）
│   ├── App.vue              # 根组件（最小演示）
│   ├── main.ts              # 入口
│   ├── env.d.ts             # unplugin-icons 类型引用
│   └── vite-env.d.ts        # 环境变量类型声明
├── .env.development         # 开发环境变量
├── .env.test                # 测试环境变量
├── .env.production          # 生产环境变量
├── .nvmrc                   # Node 版本锁定
├── eslint.config.js         # ESLint flat config
├── stylelint.config.mjs     # Stylelint 配置
├── vite.config.ts           # Vite 配置
└── tsconfig*.json           # TypeScript project references
```

## 🌍 环境变量

| 变量 | 说明 |
| --- | --- |
| `VITE_APP_BASE_API` | 接口基础路径（开发/测试默认 `/api`，配合 Mock 使用） |
| `VITE_PORT` | 开发服务器端口 |
| `VITE_APP_TITLE` | 应用标题（浏览器标签页） |
| `VITE_ENABLE_DEBUG` | 是否开启调试 |

> 本地私密配置写到 `.env.local`（已被 git 忽略，不会提交）。

## 🎭 Mock

`mock/` 目录下的文件会被 `vite-plugin-mock-pro` 自动识别。示例见 `mock/user.mock.ts`：

```ts
export default {
  '/api/user': {
    method: 'GET',
    response: ({ query }) => ({ code: 200, data: { id: query.id } }),
  },
}
```

## 🧩 图标

把 SVG 放到 `src/assets/icons/` 后，可通过虚拟模块直接导入（`local` 为集合名）：

```vue
<script setup>
import IconHome from '~icons/local/home'
</script>

<template>
  <IconHome />
</template>
```

## ✏️ 提交规范

提交信息遵循 [Conventional Commits](https://www.conventionalcommits.org/)：

```bash
feat: 新功能
fix: 修复 bug
chore: 构建 / 工具链变动
docs: 文档
style: 格式（不影响逻辑）
refactor: 重构
```

`commit-msg` 钩子会自动校验，不符合规范的提交会被拦截。

## 📄 License

[MIT](./LICENSE)

## 🚧 开发进度

- [×] 工程化基座（环境变量 / Vite / TS / ESLint / Stylelint / Mock）
- [×] 路由与权限骨架
- [×] 布局与基础组件
- [×] 登录页与数据大屏
- [ ] API 层
- [ ] 商品模块
- [ ] 权限管理模块
