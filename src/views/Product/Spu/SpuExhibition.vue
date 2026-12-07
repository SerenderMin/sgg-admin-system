<template>
  <div class="spu-exhibition">
    <el-button type="primary" :icon="Plus" @click="toAddEdition" :disabled="!addSpuButtonReady"
      v-permission="'btn.Spu.addsku'">添加SPU</el-button>
    <el-table border style="width: 100%;" :data="PagelySpuList">
      <el-table-column type="index" label="序号" align="center" width="60"></el-table-column>
      <el-table-column prop="spuName" label="SPU名称" width="100" align="center"></el-table-column>
      <el-table-column prop="description" label="SPU描述"></el-table-column>
      <el-table-column label="SPU操作" width="220" align="center">
        <template #default="{ row }">
          <el-button type="primary" circle :icon="Plus" @click="toAddSkuDialog(row)"
            v-permission="'btn.Spu.addsku'"></el-button>
          <el-button type="primary" circle :icon="Edit" @click="toUpdateEdition(row)"
            v-permission="'btn.Spu.update'"></el-button>
          <el-button type="primary" circle :icon="View" v-permission="'btn.Spu.skus'"></el-button>
          <el-button type="primary" circle :icon="Delete" @click="deleteThisSpu(row)"
            v-permission="'btn.Spu.delete'"></el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination v-if="categoryId3 > 0" v-model:current-page="currentPage" v-model:page-size="pageSize"
      :page-sizes="[3, 6, 9, 12]" size="small" background layout="prev, pager, next, jumper, ->, sizes, total"
      :total="total" @size-change="handleSizeChange" @current-change="handleCurrentChange" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Plus, Edit, Delete, View } from '@element-plus/icons-vue';
import { reqGetPagelySpuList, reqDeleteThisSpu } from '@/api/spu'
import type { SpuPagelyListRecords } from '@/api/spu/type'
import { ElMessage } from 'element-plus';

defineOptions({
  name: 'SpuExhition'
})

defineProps<{
  addSpuButtonReady: boolean
}>()

const currentPage = ref<number>(1)

const pageSize = ref<number>(3)

const total = ref<number>(0)

const PagelySpuList = ref<SpuPagelyListRecords[]>([])

const categoryId3 = ref<number>(0)

const emit = defineEmits<{
  changeToEdition: [scene: number, params?: SpuPagelyListRecords],
  changeToSkuDialog: [scene: number, params: { spuId: number, tmId: number }]
}>()

const resetSpuList = () => {
  categoryId3.value = 0
  PagelySpuList.value = []
  total.value = 0
  currentPage.value = 1
}

const getPagelySpuList = async (id3: number, goToP1?: boolean) => {
  // 没有有效的三级分类时，清空列表并终止本次请求
  if (!id3) {
    resetSpuList()
    return
  }

  // 分类发生变化后，旧页码没有意义，回到第一页
  if (categoryId3.value !== id3) {
    currentPage.value = 1
  }

  categoryId3.value = id3

  if (goToP1) {
    currentPage.value = 1
  }

  const res = await reqGetPagelySpuList(currentPage.value, pageSize.value, id3)
  if (res.data.code === 200) {
    PagelySpuList.value = res.data.data.records ?? []
    total.value = res.data.data.total
  } else {
    ElMessage({
      type: 'error',
      message: '获取SPU失败，请检查网络后重试'
    })
  }
}

const handleSizeChange = async () => {
  await getPagelySpuList(categoryId3.value, true)
}

const handleCurrentChange = async () => {
  await getPagelySpuList(categoryId3.value)
}

const toAddEdition = () => {
  emit('changeToEdition', 2)
}

const toUpdateEdition = (row: SpuPagelyListRecords) => {
  const params: SpuPagelyListRecords = JSON.parse(JSON.stringify(row))
  emit('changeToEdition', 2, params)
}

const deleteThisSpu = async (row: SpuPagelyListRecords) => {
  const res = await reqDeleteThisSpu(row.id!)
  if (res.data.code === 200) {
    ElMessage.success('删除Spu成功')
  } else {
    ElMessage.success(res.data.message)
  }
  await getPagelySpuList(categoryId3.value, true)
}

const toAddSkuDialog = (row: SpuPagelyListRecords) => {
  if (!row.id) return
  const { id: spuId, tmId } = row
  emit('changeToSkuDialog', 3, { spuId, tmId })
}

defineExpose({ getPagelySpuList, resetSpuList })
</script>

<style scoped lang="scss">
// 样式
.spu-exhibition {
  .el-button {
    margin-bottom: 20px;
  }

  .el-table {
    width: 100%;
    margin-bottom: 20px;
  }
}
</style>