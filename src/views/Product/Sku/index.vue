<template>
  <div class="sku-container">
    <el-card style="width: 100%;" shadow="hover">
      <el-table style="width: 100%; margin-bottom: 20px;" border :data="skuPagelyRecords">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="skuName" label="名称" width="120" />
        <el-table-column prop="skuDesc" label="描述" width="180" />
        <el-table-column label="默认图片" width="120">
          <template #default="{ row }">
            <img :src="row.skuDefaultImg" style="width: 100px; height: 100px;" />
          </template>
        </el-table-column>
        <el-table-column prop="weight" label="重量（g）" width="100" />
        <el-table-column prop="price" label="价格（元）" width="100" />
        <el-table-column fixed="right" label="操作" min-width="190">
          <template #default="{ row, $index }">
            <el-button type="primary" circle :icon="row.isSale ? Top : Bottom"
              @click="toggleThisOnSale(row.id, row.isSale)" v-permission="'btn.Sku.updown'"></el-button>
            <el-button type="primary" circle :icon="Edit" v-permission="'btn.Sku.update'"></el-button>
            <el-button type="primary" circle :icon="InfoFilled" @click="showSkuDetail(row.id)"
              v-permission="'btn.Sku.detail'"></el-button>
            <el-button type="primary" circle :icon="Delete" @click="deleteThisSku(row.id, $index)"
              v-permission="'btn.Sku.remove'"></el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :page-sizes="[3, 6, 9, 12]"
        background layout="prev, pager, next, jumper, ->, sizes, total" :total="total" @size-change="handleSizeChange"
        @current-change="handleCurrentChange" />
    </el-card>
    <el-drawer v-model="openDrawer" title="商品详情" direction="rtl" size="40%">
      <el-descriptions :column="1" border label-width="100px" v-loading="detailLoading">
        <el-descriptions-item label="名称">{{ skuDetail?.skuName }}</el-descriptions-item>
        <el-descriptions-item label="描述">{{ skuDetail?.skuDesc }}</el-descriptions-item>
        <el-descriptions-item label="价格">{{ skuDetail?.price }}</el-descriptions-item>
        <el-descriptions-item label="平台属性">
          <el-tag v-for="item in skuDetail?.skuAttrValueList" :key="item.valueId" class="attr-tag">
            {{ item.valueName }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="销售属性">
          <el-tag v-for="item in skuDetail?.skuSaleAttrValueList" :key="item.saleAttrValueId" class="attr-tag">
            {{ item.saleAttrValueName }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="商品图片">
          <el-carousel :interval="2000" type="card" height="200px" style="width: 100%">
            <el-carousel-item v-for="item in skuDetail?.skuImageList" :key="item.id">
              <img :src="item.imgUrl" :alt="item.imgName" class="detail-img" />
            </el-carousel-item>
          </el-carousel>
        </el-descriptions-item>
      </el-descriptions>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { reqSkuPaeglyList, reqCancelSale, reqOnSale, reqThisSkuInfo, reqDeleteSku } from '@/api/sku/index'
import type { SkuPagelyListRecords } from '@/api/sku/type'
import { Bottom, Delete, Top, Edit, InfoFilled } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';

defineOptions({
  name: 'SkuPage'
})

// const lists = [{
//   name: '买哦',
//   des: '哈哈',
//   imgurl: '#',
//   weight: 1,
//   price: 10
// }]

const currentPage = ref<number>(1)

const pageSize = ref<number>(3)

const total = ref<number>(10)

const skuPagelyRecords = ref<SkuPagelyListRecords[]>([])

const openDrawer = ref<boolean>(false)

const detailLoading = ref<boolean>(false)

const skuDetail = ref<SkuPagelyListRecords>({
  category3Id: 0,
  tmId: 0,
  skuName: '',
  weight: 0,
  price: 0,
  skuDesc: '',
  skuDefaultImg: '',
  isSale: 0,
  id: 0,
  spuId: 0,
  skuImageList: [],
  skuAttrValueList: [],
  skuSaleAttrValueList: []
})

const handleSizeChange = async () => {
  currentPage.value = 1
  await getSkuPagelyList()
}

const handleCurrentChange = async () => {
  await getSkuPagelyList()
}

const getSkuPagelyList = async () => {
  const res = await reqSkuPaeglyList(currentPage.value, pageSize.value)
  if (res.data.code !== 200) {
    ElMessage.error(res.data.message)
  }

  skuPagelyRecords.value = res.data.data.records
  total.value = res.data.data.total
}

const toggleThisOnSale = async (id: number, isSale: number) => {
  if (isSale === 1) {
    const res = await reqCancelSale(id)
    if (res.data.code !== 200) {
      ElMessage.error(res.data.message)
    }
  } else {
    const res = await reqOnSale(id)
    if (res.data.code !== 200) {
      ElMessage.error(res.data.message)
    }
  }
}

const showSkuDetail = async (id: number) => {
  openDrawer.value = true
  detailLoading.value = true
  const res = await reqThisSkuInfo(id)
  if (res.data.code !== 200) {
    ElMessage.error(res.data.message)
    detailLoading.value = false
    return
  }
  skuDetail.value = res.data.data
  detailLoading.value = false
}

const deleteThisSku = async (id: number, index: number) => {
  const res = await reqDeleteSku(id)
  if (res.data.code !== 200) {
    ElMessage.error(res.data.message)
    return
  }
  if (index < 1 && currentPage.value > 1) { currentPage.value -= 1 }
  await handleCurrentChange()
}

onMounted(async () => {
  await getSkuPagelyList()
})
</script>

<style scoped lang="scss">
// 样式
</style>