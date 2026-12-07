<template>
  <div class="triple-select-container">
    <el-select :disabled="isDisabled" v-model="selection1" filterable placeholder="请选择一级属性" @change="handleChange1">
      <el-option v-for="item in categoryList1" :key="item.id" :label="item.name" :value="item.id" />
    </el-select>
    <el-select :disabled="isDisabled" v-model="selection2" filterable placeholder="请选择二级属性" @change="handleChange2">
      <el-option v-for="item in categoryList2" :key="item.id" :label="item.name" :value="item.id" />
    </el-select>
    <el-select :disabled="isDisabled" v-model="selection3" filterable placeholder="请选择三级属性" @change="handleChange3">
      <el-option v-for="item in categoryList3" :key="item.id" :label="item.name" :value="item.id" />
    </el-select>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Category1Data, Category2Data, Category3Data } from '@/api/attr/type'

interface Props {
  categoryList1: Category1Data[],
  categoryList2?: Category2Data[],
  categoryList3?: Category3Data[],
  isReady?: boolean,
  isDisabled?: boolean
}

type seleted3Params = {
  id1: number,
  id2: number,
  id3: number
}

defineOptions({
  name: 'SelectAttr'
})

const emit = defineEmits<{
  selected1: [id: number],
  selected2: [id: number],
  selected3: [allIds: seleted3Params],
  'update:isReady': [isReady: boolean]
}>()

defineProps<Props>()

const selection1 = ref<number>()

const selection2 = ref<number>()

const selection3 = ref<number>()

const handleChange1 = () => {
  emit('update:isReady', false)
  selection2.value = undefined
  selection3.value = undefined
  if (selection1.value === undefined) {
    return
  } else {
    emit('selected1', selection1.value)
  }
}

const handleChange2 = () => {
  emit('update:isReady', false)
  selection3.value = undefined
  if (selection2.value === undefined) {
    return
  } else {
    emit('selected2', selection2.value)
  }
}

const handleChange3 = () => {
  if (selection3.value === undefined) {
    emit('update:isReady', false)
    return
  } else {
    const id1 = selection1.value!
    const id2 = selection2.value!
    const id3 = selection3.value!
    emit('update:isReady', true)
    emit('selected3', { id1, id2, id3 })
  }
}

</script>

<style scoped lang="scss">
// 样式
.triple-select-container {
  display: flex;
  justify-content: space-around;
  align-items: center;
  gap: 15px;

  .el-select {
    :deep(.el-select__wrapper) {
      box-shadow: 0 0 0 0 inset;
    }
  }
}
</style>