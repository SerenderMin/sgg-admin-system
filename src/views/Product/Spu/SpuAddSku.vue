<template>
  <div class="sku-form-container">
    <el-form :model="addSkuForm" label-width="100" style="max-width: 700px">
      <el-form-item label="SKU名称">
        <el-input v-model="addSkuForm.skuName" placeholder="请输入SKU名称" />
      </el-form-item>
      <el-form-item label="价格（元）">
        <el-input v-model="addSkuForm.price" placeholder="请输入SKU价格" />
      </el-form-item>
      <el-form-item label="重量（g）">
        <el-input v-model="addSkuForm.weight" placeholder="请输入SKU重量" />
      </el-form-item>
      <el-form-item label="SKU描述">
        <el-input v-model="addSkuForm.skuDesc" :rows="3" type="textarea" placeholder="请输入SKU描述" />
      </el-form-item>
      <el-form-item label="平台属性">
        <el-form :model="attrSelections" label-width="auto">
          <el-form-item v-for="(item, index) in skuAttrValueList" :key="item.id ?? `${item.attrName}` + index"
            :label="item.attrName ?? '无属性可选'">
            <el-select value-key="valueId" v-model="attrSelections[index]" :placeholder="`选择${item.attrName}`"
              style="width: 150px">
              <el-option v-for="(each) in item.attrValueList" :key="each.id" :label="each.valueName" :value="{
                attrId: each.attrId,
                attrName: item.attrName ?? '',
                valueId: each.id,
                valueName: each.valueName
              }" />
            </el-select>
          </el-form-item>
        </el-form>
      </el-form-item>
      <el-form-item label="销售属性">
        <el-form :model="saleAttrSelections" label-width="auto">
          <el-form-item v-for="(item, index) in skuSaleAttrValueList" :key="item.baseSaleAttrId"
            :label="item.saleAttrName">
            <el-select value-key="saleAttrValueId" v-model="saleAttrSelections[index]"
              :placeholder="`选择${item.saleAttrName}`" style="width: 150px">
              <el-option v-for="(each) in item.spuSaleAttrValueList" :key="each.id ?? each.saleAttrValueName"
                :label="each.saleAttrValueName" :value="{
                  saleAttrId: item.id!,
                  saleAttrName: item.saleAttrName,
                  saleAttrValueId: each.id!,
                  saleAttrValueName: each.saleAttrValueName
                }" />
            </el-select>
          </el-form-item>
        </el-form>
      </el-form-item>
      <el-form-item label="图片名称">
        <el-table :data="addSkuForm.skuImageList" border style="width: 100%">
          <el-table-column type="index" width="50" align="center"></el-table-column>
          <el-table-column label="图片" width="180">
            <template #default="{ row }">
              <img :src="row.imgUrl" alt="row.imgName" />
            </template>
          </el-table-column>
          <el-table-column prop="imgName" label="名称" width="180"></el-table-column>
          <el-table-column label="操作" width="180">
            <template #default="{ row }">
              <el-radio :model-value="row.isDefault === 1" :value="true" @change="setDefaultImg(row)">设置默认</el-radio>
            </template>
          </el-table-column>
        </el-table>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { reqSpuAddSku } from '@/api/sku/spu_add_sku'
import type { SkuAttrValueList, SkuSaleAttrValueList, SkuImageList } from '@/api/sku/spu_add_sku/type'
import type { SpuAddSkuP } from '@/api/sku/spu_add_sku/type'
import { reqAttr } from '@/api/attr'
import type { AttrData } from '@/api/attr/type'
import { reqGetSpuImageList, reqGetThisSaleAttr } from '@/api/spu'
import type { SpuSaleAttrList } from '@/api/spu/type'
import { ElMessage, ElNotification } from 'element-plus';

defineOptions({
  name: 'SpuAddSku'
})

const emit = defineEmits<{
  changeToExhibition: []
}>()

interface toSkuAddParams {
  id1: number,
  id2: number,
  id3: number,
  tmId: string,
  spuId: string
}

const addSkuForm = ref<SpuAddSkuP>({
  category3Id: "",
  tmId: "",
  skuName: "",
  weight: "",
  price: "",
  skuDesc: "",
  skuDefaultImg: "",
  isSale: 1,
  skuImageList: [],
  skuAttrValueList: [],
  skuSaleAttrValueList: [],
  spuId: ""
})

const resetAddSkuForm = () => {
  addSkuForm.value = {
    category3Id: "",
    tmId: "",
    skuName: "",
    weight: "",
    price: "",
    skuDesc: "",
    skuDefaultImg: "",
    isSale: 1,
    skuImageList: [],
    skuAttrValueList: [],
    skuSaleAttrValueList: [],
    spuId: ""
  }
}

const categoryIds = ref<{
  id1: number,
  id2: number,
  id3: number
}>()

const skuAttrValueList = ref<AttrData[]>([])

const skuSaleAttrValueList = ref<SpuSaleAttrList[]>([])

const attrSelections = ref<(SkuAttrValueList | undefined)[]>([])

const saleAttrSelections = ref<(SkuSaleAttrValueList | undefined)[]>([])

const getAttrs = async () => {
  const { id1, id2, id3 } = categoryIds.value!
  const res = await reqAttr(id1, id2, id3)

  if (res.data.code !== 200) {
    ElMessage.error('初始化平台属性失败')
    return
  }

  skuAttrValueList.value = res.data.data
}

const getImages = async () => {
  const res = await reqGetSpuImageList(Number(addSkuForm.value.spuId))

  if (res.data.code !== 200) {
    ElMessage.error('初始化图片失败')
    return
  }

  addSkuForm.value.skuImageList = res.data.data.map((item) => ({
    spuImgId: item.id,
    imgName: item.imgName,
    imgUrl: item.imgUrl,
    isDefault: 0
  }))

  if (addSkuForm.value.skuImageList.length) {
    setDefaultImg(addSkuForm.value.skuImageList[0])
  }
}

const getSaleAttrs = async () => {
  const res = await reqGetThisSaleAttr(Number(addSkuForm.value.spuId))

  if (res.data.code !== 200) {
    ElMessage.error('初始化销售属性失败')
    return
  }

  skuSaleAttrValueList.value = res.data.data
}

const setDefaultImg = (target: SkuImageList) => {
  addSkuForm.value.skuImageList.forEach((img) => {
    img.isDefault = img === target ? 1 : 0
  })
  addSkuForm.value.skuDefaultImg = target.imgUrl
}

const initSkuForm = async (params: toSkuAddParams) => {
  resetAddSkuForm()
  const { id1, id2, id3, spuId, tmId } = params
  categoryIds.value = { id1, id2, id3 }
  addSkuForm.value.tmId = tmId
  addSkuForm.value.spuId = spuId
  addSkuForm.value.category3Id = String(id3)
  try {
    await getAttrs()
    await getImages()
    await getSaleAttrs()
  } catch {
    ElNotification.error('初始化失败')
  }
}

const saveAddSkuForm = async () => {
  if (!addSkuForm.value.skuName.trim()) {
    ElMessage.warning('请输入 SKU 名称')
    return
  }
  if (!addSkuForm.value.price.trim()) {
    ElMessage.warning('请输入 SKU 价格')
    return
  }
  if (!addSkuForm.value.skuDefaultImg) {
    ElMessage.warning('请设置默认图片')
    return
  }

  addSkuForm.value.skuAttrValueList = attrSelections.value.flatMap((item) => item ? [item] : [])
  addSkuForm.value.skuSaleAttrValueList = saleAttrSelections.value.flatMap((item) => (item ? [item] : []))

  const res = await reqSpuAddSku(addSkuForm.value)
  if (res.data.code === 200) {
    ElMessage.success('添加 SKU 成功')
    emit('changeToExhibition', 1)
  } else {
    ElMessage.error(res.data.message)
  }
}

defineExpose({ initSkuForm, saveAddSkuForm })
</script>

<style scoped lang="scss">
// 样式
</style>
