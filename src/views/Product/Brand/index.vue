<template>
  <div class="brand-container">
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <el-button :icon="Plus" @click="getAdd" v-permission="'btn.Trademark.add'">添加品牌</el-button>
        </div>
      </template>
      <el-table :data="brandList" style="width: 100%" border>
        <el-table-column type="index" label="序号" min-width="20px" align="center" />
        <el-table-column prop="tmName" label="品牌名称" />
        <el-table-column label="品牌Logo">
          <template #default="{ row }">
            <!-- <img :src="row.logoUrl" :alt="row."> -->
            <p>{{ row.logoUrl }}</p>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="{ row }">
            <!-- <el-button :icon="Edit" circle @click="getEdit" />
        <el-button :icon="Delete" circle @click="getDelete" /> -->
            <el-button :icon="Edit" circle @click="getEdit(row.id, row.tmName, row.logoUrl)"
              v-permission="'btn.Trademark.update'" />
            <el-popconfirm class="box-item" title="确定要删除本品牌吗?" placement="right" width="200"
              @confirm="confirmDelete(row.id)">
              <template #reference>
                <el-button :icon="Delete" circle />
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :page-sizes="[3, 10, 30, 100]"
        size="small" background layout=" prev, pager, next, jumper, ->, sizes, total" :total="total"
        style="margin-top: 20px;" @size-change="handleSizeChangeReq" @current-change="handlePageChangeReq" />
    </el-card>
    <el-dialog v-model="showDialog" :title="dialogForm.id ? '编辑品牌' : '添加品牌'" width="500">
      <el-form :model="dialogForm" :rules="dialogRules" ref="dialogRef">
        <el-form-item label="品牌名称" prop="tmName">
          <el-input v-model="dialogForm.tmName" autocomplete="off" />
        </el-form-item>
        <el-form-item label="品牌Logo" prop="logoUrl">
          <el-upload class="avatar-uploader" drag :http-request="uploadLogo" :show-file-list="false"
            :before-upload="beforeLogoUpload">
            <img v-if="dialogForm.logoUrl.startsWith('http')" src="#" class="avatar" />
            <div v-else>
              <p>{{ dialogForm.logoUrl }}</p>
              <el-icon class="avatar-uploader-icon">
                <Plus />
              </el-icon>
            </div>
          </el-upload>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="cancelForm">取消</el-button>
          <el-button type="primary" @click="submitForm">确定</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { reqTradeMark, reqAddOrUpdateBrand, reqDeleteBrand } from '@/api/brand/index.ts'
import type { Records, BrandDialogForm } from '@/api/brand/type'
import { reqUploadFile } from '@/api/upload';
import { Delete, Edit, Plus } from '@element-plus/icons-vue';
import { ElNotification, type UploadRawFile, type UploadRequestOptions, type FormInstance, type FormRules, type FormItemRule } from 'element-plus';

defineOptions({
  name: 'BrandPage'
})

type FormValidator = NonNullable<FormItemRule['validator']>

const currentPage = ref(1)

const pageSize = ref(3)

const total = ref(0)

const brandList = ref<Records[]>([])

const showDialog = ref(false)

const dialogForm = reactive<BrandDialogForm>({
  id: null,
  tmName: '',
  logoUrl: ''
})

const dialogRef = ref<FormInstance>()

const validateTmName: FormValidator = (__rule, value, callback) => {
  if (/^(?=[A-Za-z0-9._-]{2,12}$)[A-Za-z][A-Za-z0-9]*(?:[._-][A-Za-z0-9]+)*$/.test(value)) {
    callback()
  } else {
    callback(new Error('请输入2–12位品牌名'))
  }
}

const validateLogoUrl: FormValidator = (__rule, value, callback: (e?: Error) => void) => {
  if (value) {
    callback()
  } else {
    callback(new Error('请上传图片'))
  }
}

const dialogRules = reactive<FormRules<typeof dialogForm>>({
  tmName: [
    {
      required: true,
      trigger: 'blur',
      message: '品牌名不能为空'
    },
    {
      trigger: 'blur',
      validator: validateTmName
    }
  ],
  logoUrl: [
    {
      required: true,
      validator: validateLogoUrl
    }
  ]
})

const getBrandPage = async (currentPage: number, pageSize: number) => {
  const res = await reqTradeMark(currentPage, pageSize)
  if (res.data.code === 200) {
    brandList.value = res.data.data.records
    total.value = res.data.data.total
  }
}

const uploadLogo = async (options: UploadRequestOptions) => {
  const res = await reqUploadFile(options.file)
  // console.log(res)
  if (res.data.code === 200) {
    dialogForm.logoUrl = res.data.data
    dialogRef.value?.clearValidate(['logoUrl'])
  }
  else { ElNotification.error('图片上传失败') }
}
const beforeLogoUpload = (rawFile: UploadRawFile) => {
  // console.log(rawFile)
  if (!(rawFile.type === 'image/png' || rawFile.type === 'image/jpg' || rawFile.type === 'image/gif')) {
    return false
  }
  if (rawFile.size > 1048576) {
    return false
  }
}

onMounted(async () => {
  await getBrandPage(currentPage.value, pageSize.value)
})

const handleSizeChangeReq = async () => {
  currentPage.value = 1
  await getBrandPage(currentPage.value, pageSize.value)
}

const handlePageChangeReq = async () => {
  await getBrandPage(currentPage.value, pageSize.value)
}

const resetDialogForm = () => {
  dialogForm.id = null
  dialogForm.tmName = ''
  dialogForm.logoUrl = ''
}
const cancelForm = () => {
  showDialog.value = false
  resetDialogForm()
}

const getAdd = () => {
  dialogRef.value?.clearValidate(['tmName', 'logoUrl'])
  resetDialogForm()
  showDialog.value = true
}
const submitForm = async () => {
  try { await dialogRef.value?.validate() }
  catch (e) {
    return e
  }
  const res = await reqAddOrUpdateBrand(dialogForm)
  if (res.data.code === 200) {
    if (dialogForm.id) {
      await handlePageChangeReq()
      ElNotification.success('修改品牌成功')
    } else {
      await handleSizeChangeReq()
      ElNotification.success('上传新品牌成功')
    }
  } else {
    ElNotification.error('操作失败')
  }
  cancelForm()
}

const getEdit = (id: number, tmName: string, logoUrl: string) => {
  dialogRef.value?.clearValidate(['tmName', 'logoUrl'])
  showDialog.value = true
  dialogForm.id = id
  dialogForm.tmName = tmName
  dialogForm.logoUrl = logoUrl
}

const confirmDelete = async (id: number) => {
  const res = await reqDeleteBrand(id)
  if (res.data.code === 200) {
    currentPage.value = brandList.value.length <= 1 && currentPage.value !== 1
      ? currentPage.value - 1
      : currentPage.value
    await handlePageChangeReq()
  } else {
    ElNotification.error(res.data.message)
  }
}
</script>

<style scoped lang="scss">
// 样式
.brand-container {
  width: 100%;

  .el-card {
    --el-card-border-color: #7c616c;

    // --el-card-bg-color: #F6F2FF;

    border-radius: var(--el-card-border-radius);
    border: 1px solid var(--el-card-border-color);
    background-color: var(--el-card-bg-color);
    color: var(--el-text-color-primary);
  }

  :deep(.el-table) {
    --el-table-border-color: #7c616c;

    // --el-table-header-text-color: #80858e;
    --el-table-header-text-color: #7C616C;
    --el-table-row-hover-bg-color: #DDCAD9;
    --el-table-text-color: #7C616C;

  }

  :deep(.el-button) {
    --el-button-bg-color: #DDCAD9;
    --el-button-text-color: #7C616C;
    --el-button-border-color: #7C616C;
    --el-button-hover-bg-color: #F7EBFD;
    --el-button-hover-text-color: #7C616C;
    --el-button-hover-border-color: #7C616C;
    --el-button-active-bg-color: #F6F2FF;
    --el-button-active-border-color: #F6F2FF;
  }
}
</style>