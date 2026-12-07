<template>
  <div class="spu-container">
    <el-card style="width: 100%; margin-bottom: 10px;" shadow="hover">
      <select-attr :is-disabled="isSelectAttrDisabled" :category-list1="categoryList1 ?? []"
        :category-list2="categoryList2" :category-list3="categoryList3" @selected1="getCategory2"
        @selected2="getCategory3" @selected3="triggerGetPagelySpuList"></select-attr>
    </el-card>
    <el-card style="width: 100%;" shadow="hover">
      <spu-edition v-show="isEdit" :c3Id="categoryIds ? categoryIds.id3 : 0" ref="spuEditionRef"
        @changeToExhibition="enterSpuExhibition"></spu-edition>
      <spu-exhibition v-show="!isEdit" ref="spuExbitionRef" @changeToEdition="enterSpuEdition"
        @changeToSkuDialog="enterSkuAddDialog" :addSpuButtonReady="addSpuButtonReady"></spu-exhibition>
      <el-dialog v-model="isShowSkuForm" width="700">
        <SpuAddSku ref="skuAddSkuRef" @changeToExhibition="onSkuSaved"></SpuAddSku>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="isShowSkuForm = false">取消</el-button>
            <el-button type="primary" @click="saveAddSkuForm">
              保存
            </el-button>
          </div>
        </template>
      </el-dialog>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, nextTick, onMounted } from 'vue';
import SelectAttr from '@/components/SelectAttr.vue';
import SpuExhibition from './SpuExhibition.vue';
import SpuEdition from './SpuEdition.vue';
import SpuAddSku from './SpuAddSku.vue';
import { reqCategory1, reqCategory2, reqCategory3 } from '@/api/attr';
import type { SpuPagelyListRecords } from '@/api/spu/type'
import type { Category1Data, Category2Data, Category3Data } from '@/api/attr/type'
import { ElNotification } from 'element-plus';

defineOptions({
  name: 'SpuPage'
})

interface CategoryIds {
  id1: number,
  id2: number,
  id3: number
}

const isSelectAttrDisabled = ref<boolean>(false)

const isEdit = ref<boolean>(false)

const categoryList1 = ref<Category1Data[]>()

const categoryList2 = ref<Category2Data[]>()

const categoryList3 = ref<Category3Data[]>()

const categoryIds = ref<CategoryIds>()

const addSpuButtonReady = computed(() => Boolean(categoryIds.value?.id3))

const spuExbitionRef = ref<InstanceType<typeof SpuExhibition>>()

const spuEditionRef = ref<InstanceType<typeof SpuEdition>>()

const skuAddSkuRef = ref<InstanceType<typeof SpuAddSku>>()

const isShowSkuForm = ref<boolean>(false)

const clearSpuView = () => {
  categoryIds.value = undefined
  spuExbitionRef.value?.resetSpuList()
}

const getCategory1 = async () => {
  clearSpuView()
  const res = await reqCategory1()
  if (res.data.code === 200) {
    categoryList1.value = res.data.data
  } else {
    ElNotification.error(res.data.message)
  }
}

const getCategory2 = async (id: number) => {
  clearSpuView()
  const res = await reqCategory2(id)
  // console.log(res.data)
  if (res.data.code === 200) {
    categoryList2.value = res.data.data
    categoryList3.value = undefined
  } else {
    ElNotification.error(res.data.message)
  }
}

const getCategory3 = async (id: number) => {
  clearSpuView()
  const res = await reqCategory3(id)
  if (res.data.code === 200) {
    categoryList3.value = res.data.data
  } else {
    ElNotification.error(res.data.message)
  }
}

const triggerGetPagelySpuList = async (allIds: CategoryIds) => {
  categoryIds.value = allIds
  await spuExbitionRef.value?.getPagelySpuList(allIds.id3)
}

const enterSpuEdition = async (toScene: number, params?: SpuPagelyListRecords) => {
  if (toScene !== 2) return
  isSelectAttrDisabled.value = true
  isEdit.value = true

  await nextTick()

  spuEditionRef.value?.editInitFormContent(params)
}
const enterSpuExhibition = async (toScene: number, didSave?: boolean) => {
  if (toScene !== 1) return
  isSelectAttrDisabled.value = false
  isEdit.value = false

  await nextTick()

  if (!(categoryIds.value?.id3)) return
  spuExbitionRef.value?.getPagelySpuList(categoryIds.value.id3, didSave)
}

const enterSkuAddDialog = async (toScene: number, params: { spuId: number, tmId: number }) => {
  if (toScene !== 3) return
  isShowSkuForm.value = true

  await nextTick()

  const { tmId, spuId } = params
  const toAddSkuParams = {
    ...categoryIds.value!,
    tmId: String(tmId),
    spuId: String(spuId)
  }
  skuAddSkuRef.value?.initSkuForm(toAddSkuParams)
}

const saveAddSkuForm = async () => {
  await skuAddSkuRef.value?.saveAddSkuForm()
}

const onSkuSaved = () => {
  isShowSkuForm.value = false
  const id3 = categoryIds.value?.id3
  if (id3) spuExbitionRef.value?.getPagelySpuList(id3)
}

onMounted(async () => {
  isShowSkuForm.value = false
  await getCategory1()
})
</script>

<style scoped lang="scss">
// 样式
</style>