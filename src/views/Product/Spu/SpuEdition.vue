<template>
  <div class="spu-edition">
    <el-form :model="formSelectContent" label-width="100px">
      <el-form-item label="Spu名称">
        <el-input v-model="formSelectContent.spuName"></el-input>
      </el-form-item>
      <el-form-item label="Spu品牌">
        <el-select placeholder="请选择品牌" style="width: 180px;" v-model="formSelectContent.tmId">
          <el-option v-for="item in formAllBrandList" :key="item.id" :label="item.tmName" :value="item.id"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="Spu描述">
        <el-mention v-model="formSelectContent.description" type="textarea" placeholder="请输入SPU描述"
          style="width: 100%;"></el-mention>
      </el-form-item>
      <el-form-item label="Spu图片">
        <el-upload v-model:file-list="uploadImageList" :http-request="uploadNewSpuImageList" list-type="picture-card"
          :before-upload="doImageJudgement" :on-preview="handlePreview">
          <el-icon>
            <Plus />
          </el-icon>
        </el-upload>
        <el-dialog v-model="showImageDialog">
          <img w-full :src="imgUrl" alt="Preview Image" />
        </el-dialog>
      </el-form-item>
      <el-form-item label="Spu销售属性">
        <el-select :placeholder="`还有${showSaleAttr.length}个属性可添加`" style="width: 180px;" v-model="selectSaleAttrId">
          <el-option v-for="item in showSaleAttr" :key="item.id" :label="item.name" :value="item.id">
          </el-option>
        </el-select>
        <el-button type="primary" :icon="Plus" style="margin-left: 10px;" :disabled="!selectSaleAttrId"
          @click="addThisSpuAttr">添加属性</el-button>
        <el-table :data="formSaleAttrList" border style="width: 100%;">
          <el-table-column type="index" label="序号" align="center"></el-table-column>
          <el-table-column prop="saleAttrName" label="销售属性名字"></el-table-column>
          <el-table-column label="销售属性值">
            <template #default="{ row, $index }">
              <el-tag v-for="(item, index) in row.spuSaleAttrValueList" :key="item.id ?? item.saleAttrValueName"
                closable @close="row.spuSaleAttrValueList.splice(index, 1)" style="margin: 5px;">{{
                  item.saleAttrValueName }}</el-tag>
              <el-button v-if="addingRow !== $index" :icon="Plus" type="primary"
                @click="addThisAttrValue($index)">添加属性值</el-button>
              <el-input v-else :ref="composeIptRefs($index)" v-model="iptValue" @blur="blurThisAttrValue(row, $index)"
                @keyup.enter="blurThisAttrValue(row, $index)" />
            </template>
          </el-table-column>
          <el-table-column label="操作">
            <template #default="{ $index }">
              <el-button type="primary" circle :icon="Delete" @click="deleteThisAttr($index)">
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="SaveOrUpdateThisSpu">保存</el-button>
        <el-button type="primary" @click="cancelOperateThisSpu">取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { Delete, Plus } from '@element-plus/icons-vue';
import { ref, computed, nextTick, type ComponentPublicInstance } from 'vue';
import { reqGetAllSaleAttr, reqGetSpuImageList, reqGetThisSaleAttr, reqSaveOrUpdateThisSpu } from '@/api/spu'
import type { SpuPagelyListRecords, SpuImageList, SpuSaleAttrList, SpuAllSaleAttrData, SaveOrUpdateThisSpuParams } from '@/api/spu/type'
import { reqUploadFile } from '@/api/upload';
import { reqAllBrandList } from '@/api/brand'
import type { Records } from '@/api/brand/type'
import { ElMention, ElMessage, ElNotification, type UploadRequestOptions, type UploadUserFile, type ElInput, type UploadFile } from 'element-plus';

type ElInputInstance = InstanceType<typeof ElInput>

defineOptions({
  name: 'SpuEdition'
})

const props = defineProps<{
  c3Id: number
}>()

const emits = defineEmits<{
  changeToExhibition: [toScene: number, didSave: boolean]
}>()

const formSelectContent = ref<SpuPagelyListRecords>({
  createTime: '',
  updateTime: '',
  spuName: '',
  description: '',
  category3Id: 0,
  tmId: 0,
  spuImageList: null,
  spuSaleAttrList: null,
})

const formImageList = ref<SpuImageList[]>([])

const formSaleAttrList = ref<SpuSaleAttrList[]>([])

const formAllSaleAttr = ref<SpuAllSaleAttrData[]>([])

const formAllBrandList = ref<Records[]>([])

const uploadImageList = ref<UploadUserFile[]>([])

const showImageDialog = ref<boolean>(false)

const selectSaleAttrId = ref<number>()

const imagesIlegal = new Set(['image/png', 'image/jpeg', 'image/gif', 'image/webp'])

const previewUrl = ref<string>('')

const addingRow = ref<number>(-1)

const iptValue = ref<string>('')

const iptRefs = new Map<number, ElInputInstance>()

const showSaleAttr = computed(() => {
  return formAllSaleAttr.value.filter((item) => {
    return formSaleAttrList.value.every((each) => {
      return each.baseSaleAttrId !== item.id
    })
  })
})

const composeIptRefs = (index: number) => {
  return (el: Element | ComponentPublicInstance | null) => {
    if (el) iptRefs.set(index, el as ElInputInstance)
    else iptRefs.delete(index)
  }
}

const resetFormSelectContent = () => {
  formSelectContent.value = {
    createTime: '',
    updateTime: '',
    spuName: '',
    description: '',
    category3Id: props.c3Id,
    tmId: 0,
    spuImageList: null,
    spuSaleAttrList: null
  }
}

const doImageJudgement = (file: File) => {
  if (!imagesIlegal.has(file.type)) {
    ElNotification.error('只能上传 png / jpg / gif / webp 格式的图片')
    return false
  }
  if (file.size / 1024 / 1024 > 4) {
    ElNotification.error('请上传4MB以下的文件')
    return false
  }
}

const uploadNewSpuImageList = async (options: UploadRequestOptions) => {
  const res = await reqUploadFile(options.file)
  if (res.data.code === 200) {
    const target = uploadImageList.value.find((file) => file.uid === options.file.uid)
    if (target) {
      if (target.url?.startsWith('blob:')) URL.revokeObjectURL(target.url)
      target.url = res.data.data
    }
    ElMessage({
      type: 'success',
      message: '图片上传成功'
    })
  } else {
    ElMessage({
      type: 'error',
      message: '图片上传失败'
    })
  }
}

const editInitFormContent = async (spuRecords?: SpuPagelyListRecords) => {
  if (spuRecords && spuRecords.id) {
    formSelectContent.value = { ...spuRecords }
    await getImageList(spuRecords.id)
    await getSaleAttrValues(spuRecords.id)
  } else {
    resetFormSelectContent()
  }
  await getAllBrandList()
  await getAllSaleAttr()
}

const getAllBrandList = async () => {
  const res = await reqAllBrandList()
  if (res.data.code === 200) {
    formAllBrandList.value = res.data.data
  } else {
    ElMessage.error('获取品牌列表失败')
  }
}

const changeUploadToFormImageList = () => {
  formImageList.value = uploadImageList.value.flatMap((item) => {
    if (!item.url || item.url.startsWith('blob:')) return []
    return [{
      spuId: formSelectContent.value.id,
      id: item.uid,
      imgName: item.name,
      imgUrl: item.url
    }]
  })
}

const changeFormToUploadImageList = (formImageLists: SpuImageList[]) => {
  return formImageLists.map((item) => {
    return {
      uid: item.id,
      name: item.imgName,
      url: item.imgUrl
    }
  })
}

const getAllSaleAttr = async () => {
  const res = await reqGetAllSaleAttr()
  if (res.data.code === 200) formAllSaleAttr.value = res.data.data
  if (res.data.code !== 200) ElMessage.error('获取销售属性列表失败')
}

const getImageList = async (id: number) => {
  const res = await reqGetSpuImageList(id)
  if (res.data.code === 200) {
    uploadImageList.value = changeFormToUploadImageList(res.data.data)
  } else {
    ElMessage.error('获取图片列表失败')
  }
  // uploadImageList.value = {
}

const handlePreview = (file: UploadFile) => {
  previewUrl.value = file.url ?? ''
  showImageDialog.value = true
}

const getSaleAttrValues = async (id: number) => {
  const res = await reqGetThisSaleAttr(id)
  if (res.data.code === 200) {
    formSaleAttrList.value = res.data.data
  } else {
    ElMessage.error('获取图片列表失败')
  }
}

// const deleteThisSpuAttrValue = (row, index: number) => {
//   row.spuSaleAttrValueList.splice(index, 1)
// }


const SaveOrUpdateThisSpu = async () => {
  // emits('changeToExhibition', 1, true)
  // formSelectContent.value.spuImageList = formImageList.valueeditInitFormContent
  // formSelectContent.value.spuSaleAttrList = formSaleAttrList.value
  // if (!(formSelectContent.value.spuImageList && ormSelectContent.value.spuSaleAttrList)) return
  // const res = await reqSaveOrUpdateThisSpu(formSelectContent.value)
  // if (res.data.code === 200) {
  //   ElMessage.success('上传Spu成功')
  // } else {
  //   ElMessage.error('上传Spu失败')
  // }

  changeUploadToFormImageList()
  const payload: SaveOrUpdateThisSpuParams = {
    ...formSelectContent.value,
    spuImageList: formImageList.value,
    spuSaleAttrList: formSaleAttrList.value
  }
  if (!payload.spuImageList.length || !payload.spuSaleAttrList.length) {
    return ElMessage.error('请至少上传一个图片并添加一个销售属性')
  }

  const res = await reqSaveOrUpdateThisSpu(payload)
  if (res.data.code === 200) {
    let msg: string
    if (payload.id) {
      msg = '修改msg成功'
      emits('changeToExhibition', 1, true)
    } else {
      msg = '上传msg成功'
      emits('changeToExhibition', 1, true)
    }
    ElMessage.success(`${msg}`)
  } else {
    ElMessage.error(res.data.message)
  }
}

const cancelOperateThisSpu = () => {
  emits('changeToExhibition', 1)
}

const addThisSpuAttr = () => {
  const baseSaleAttrId = selectSaleAttrId.value ?? 0
  const saleAttrName = (formAllSaleAttr.value.find((item) => { return item.id === baseSaleAttrId }))?.name ?? ''
  const spuId = formSelectContent.value.id

  if (!baseSaleAttrId || !saleAttrName) { return }

  formSaleAttrList.value.push({
    baseSaleAttrId,
    saleAttrName,
    spuId,
    spuSaleAttrValueList: []
  })
}

const blurThisAttrValue = (row: SpuSaleAttrList, index: number) => {
  if (addingRow.value !== index) return
  const thisIptRef = iptRefs.get(index) || null
  if (!thisIptRef || !iptValue.value) {
    addingRow.value = -1
    return
  }
  if (!iptValue.value.trim()) {
    addingRow.value = -1
    return
  }
  const { baseSaleAttrId, spuId } = row
  formSaleAttrList.value[index]?.spuSaleAttrValueList.push({
    baseSaleAttrId,
    saleAttrValueName: iptValue.value.trim(),
    spuId
  })
  iptValue.value = ''
  addingRow.value = -1
}

const addThisAttrValue = async (index: number) => {
  addingRow.value = index

  await nextTick()
  iptRefs.get(index)?.focus()
}

const deleteThisAttr = (index: number) => {
  formSaleAttrList.value.splice(index, 1)
}

defineExpose({ editInitFormContent })
</script>

<style scoped lang="scss">
// 样式
.spu-edition {
  .el-button {}

  .el-table {
    margin-top: 20px;
  }
}
</style>