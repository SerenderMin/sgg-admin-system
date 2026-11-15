import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'
import { defineConfig } from 'eslint/config'
import eslintConfigPrettier from 'eslint-config-prettier'

export default defineConfig([
  // 0. 忽略构建产物与依赖目录（与 .gitignore 保持一致）
  {
    ignores: ['dist/**', 'node_modules/**'],
  },

  // 1. 基础 JS 规则
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser },
  },

  // 2. TS 推荐规则
  tseslint.configs.recommended,

  // 3. Vue 推荐规则
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
    extends: [pluginVue.configs['flat/essential']],
  },

  // 4. 针对 Vue 的解析器配置，以及开启 TS 的“类型感知”功能
  {
    files: ['**/*.vue', '**/*.ts', '**/*.mts', '**/*.cts'],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
        // 👇 新增：这是让 require-await 等高级规则生效的关键
        projectService: true,
        extraFileExtensions: ['.vue'],
      },
    },
  },

  // 5. TypeScript 质量规则
  {
    files: ['**/*.ts', '**/*.mts', '**/*.cts', '**/*.vue'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/require-await': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
    },
  },

  // 6. Vue 质量规则
  {
    files: ['**/*.vue'], // 限定只对 vue 文件生效
    rules: {
      'vue/no-v-html': 'error',
      'vue/require-v-for-key': 'error',
      'vue/no-use-v-if-with-v-for': 'error',
      'vue/multi-word-component-names': 'error',
    },
  },

  // 7. 通用质量规则
  {
    rules: {
      'no-console': 'warn',
      eqeqeq: ['error', 'always'],
      'no-lone-blocks': 'error',
    },
  },

  // 8. 放在最后！关闭所有与 Prettier 冲突的格式规则
  eslintConfigPrettier,
])
