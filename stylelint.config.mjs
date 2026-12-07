/** @type {import('stylelint').Config} */
export default {
  extends: [
    'stylelint-config-standard-scss',
    'stylelint-config-standard-vue/scss', // 注意：这一项必须放在数组最后
  ],
  rules: {
    // 新增：允许 BEM 规范（如 el-input__wrapper, el-input--large）以及普通 kebab-case
    'selector-class-pattern': [
      '^[a-z]([-]?[a-z0-9]+)*(__[a-z0-9]([-]?[a-z0-9]+)*)?(--[a-z0-9]([-]?[a-z0-9]+)*)?$',
      {
        resolveNestedSelectors: true,
        message: 'Expected class selector to be kebab-case or BEM (block__element--modifier)',
      },
    ],
    // reset.scss 里故意保留的浏览器私有前缀（兼容 iOS / 旧版浏览器）
    'property-no-vendor-prefix': [
      true,
      { ignoreProperties: ['appearance', 'text-size-adjust'] },
    ],
    // 允许 currentColor 这种 CSS 规范原生的驼峰写法
    'value-keyword-case': ['lower', { ignoreKeywords: ['currentColor'] }],
    // 前缀 + 无前缀成对出现（如 -webkit-appearance / appearance）不算重复
    'declaration-block-no-duplicate-properties': [
      true,
      { ignoreProperties: ['appearance', 'text-size-adjust'] },
    ],
  },
}