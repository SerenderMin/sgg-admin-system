<template>
  <div class="attr-container">
    <el-card style="width: 100%; margin-bottom: 10px" shadow="hover">
      <SelectAttr :categoryList1="categoryList1" :categoryList2="categoryList2" :categoryList3="categoryList3"
        @selected1="getCategory2" @selected2="getCategory3" @selected3="getAttr" v-model:isReady="isReady"
        :isDisabled="isEdit"></SelectAttr>
    </el-card>
    <el-card style="width: 100%" shadow="hover">
      <div class="editCard" v-if="isEdit">
        <div class="name-edit">
          <p>属性名称</p>
          <el-input v-model="attrValueLists.attrName" placeholder="请输入属性名"></el-input>
        </div>
        <div class="button-operate">
          <el-button :disabled="attrValueLists.attrName ? false : true" :icon="Plus" @click="addAttrValue"
            v-permission="'btn.Attr.add'">添加属性值</el-button>
          <el-button :icon="Delete" @click="cancelAttrSettings">取消</el-button>
        </div>
        <el-table :data="attrValueLists.attrValueList" border style="width: 100%">
          <el-table-column type="index" label="序号" width="60" align="center" />
          <el-table-column label="属性值名称">
            <template #default="{ row, $index }">
              <el-input v-if="row.isLook" v-model="row.valueName" @blur="handleBlur(row.valueName, $index)"
                :ref="(el) => setValueRefs(el, $index)"></el-input>
              <p v-else @click="handleFocus($index)">{{ row.valueName }}</p>
            </template>
          </el-table-column>
          <el-table-column label="属性值操作" width="180px">
            <!-- <template #default="{ row }"> -->
            <template #default="{ $index }">
              <el-button :icon="Delete" @mousedown.prevent @click="deleteThisValue($index)"></el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-button :disabled="attrValueLists.attrValueList.length === 0" @click="saveAttrSettings">保存</el-button>
        <el-button :icon="Delete" @click="cancelAttrSettings">取消</el-button>
      </div>
      <div class="showCard" v-else>
        <el-button :disabled="!isReady" :icon="Plus" style="margin-bottom: 20px;" @click="openEditWindow"
          v-permission="'btn.Attr.add'">添加属性</el-button>
        <el-table :data="attrList" style="width: 100%" border>
          <el-table-column type="index" label="序号" width="60" align="center" />
          <el-table-column prop="attrName" label="属性名称" width="150" align="center" />
          <el-table-column prop="attrValueList" label="属性值名称">
            <template #default="{ row }">
              <el-tag v-for="item in row.attrValueList" :key="item.id" type="primary" effect="plain"
                style="margin: 5px;">
                {{ item.valueName }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="150px">
            <template #default="{ row, $index }">
              <el-button :icon="Edit" circle @click="editThisValue(row)" v-permission="'btn.Attr.update'" />
              <el-button :icon="Delete" circle @click="removeThisAttr(row, $index)" v-permission="'btn.Attr.remove'" />
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, nextTick, type ComponentPublicInstance } from 'vue';
import { reqCategory1, reqCategory2, reqCategory3, reqAttr, reqAddOrUpdateAttr, reqDeleteAttr } from '@/api/attr'
import type { Category1Data, Category2Data, Category3Data, AttrData, AttrValue } from '@/api/attr/type'
import SelectAttr from '@/components/SelectAttr.vue'
import { ElNotification, type InputInstance } from 'element-plus';
import { Plus, Edit, Delete } from '@element-plus/icons-vue';

type IdList = {
  id1: number,
  id2: number,
  id3: number
}

defineOptions({
  name: 'AttrPage'
})

const categoryList1 = ref<Category1Data[]>([])

const categoryList2 = ref<Category2Data[]>([])

const categoryList3 = ref<Category3Data[]>([])

const isReady = ref<boolean>(false)

const isEdit = ref<boolean>(false)

const idList = ref<IdList>()

// const isDisabled = ref<boolean>(false)

type GetAttrParams = {
  id1: number,
  id2: number,
  id3: number
}

const attrList = ref<AttrData[]>([])

const attrValueLists = ref<AttrData>({
  attrName: null,
  categoryId: null,
  categoryLevel: null,
  attrValueList: []
})

const getCategory1 = async () => {
  const res = await reqCategory1()
  if (res.data.code === 200) {
    categoryList1.value = res.data.data
  } else {
    ElNotification.error(res.data.message)
  }
}

const getCategory2 = async (id: number) => {
  const res = await reqCategory2(id)
  // console.log(res.data)
  if (res.data.code === 200) {
    categoryList2.value = res.data.data
  } else {
    ElNotification.error(res.data.message)
  }
}

const getCategory3 = async (id: number) => {
  const res = await reqCategory3(id)
  if (res.data.code === 200) {
    categoryList3.value = res.data.data
  } else {
    ElNotification.error(res.data.message)
  }
}

const getAttr = async (allIds: GetAttrParams) => {
  idList.value = allIds

  const id1 = allIds.id1
  const id2 = allIds.id2
  const id3 = allIds.id3

  const res = await reqAttr(id1, id2, id3)
  if (res.data.code === 200) {
    if (res.data.data.length === 0) {
      attrList.value = []
      ElNotification.error('数据库较少，请使用手机+手机通讯+手机组合')
    } else {
      attrList.value = res.data.data
    }
  }
}

const openEditWindow = () => {
  isEdit.value = true
  attrValueLists.value = {
    attrName: null,
    categoryId: null,
    categoryLevel: null,
    attrValueList: []
  }
  resetValueEditing()
}


const onlyOneLock = ref<number>()

const valueRefs = ref<(InputInstance | null)[]>([])

const resetValueEditing = () => {
  onlyOneLock.value = undefined
  valueRefs.value = []
}

const setValueRefs = (el: Element | ComponentPublicInstance | null, index: number) => {
  valueRefs.value[index] = el as InputInstance | null
}

const addAttrValue = async () => {
  if (onlyOneLock.value !== undefined) {
    handleBlur(attrValueLists.value.attrValueList[onlyOneLock.value]?.valueName, onlyOneLock.value)
  }
  attrValueLists.value.attrValueList.push({ isLook: true } as AttrValue)
  onlyOneLock.value = attrValueLists.value.attrValueList.length - 1
  await nextTick(() => {
    valueRefs.value?.at(-1)?.focus()
  })
}

const deleteThisValue = (index: number) => {
  attrValueLists.value.attrValueList.splice(index, 1)
}

const handleBlur = (valueName: string | null, index: number) => {
  if (!valueName) {
    deleteThisValue(index)
  } else (
    attrValueLists.value.attrValueList[index].isLook = false
  )
  onlyOneLock.value = undefined
}

const handleFocus = async (index: number) => {
  onlyOneLock.value = index
  attrValueLists.value.attrValueList[index].isLook = true
  await nextTick()
  valueRefs.value[index]?.focus()
}

const saveAttrSettings = async () => {
  attrValueLists.value.categoryLevel = 3
  attrValueLists.value.categoryId = idList.value!.id3
  const res = await reqAddOrUpdateAttr(attrValueLists.value)
  if (res.data.code === 200) {
    ElNotification.success('属性保存成功')
  } else {
    ElNotification.error(res.data.message)
  }
  isEdit.value = false
  // console.log(attrValueLists.value)
  try {
    await getAttr(idList.value!)
  } catch {
    ElNotification.error('网络错误，请刷新重试')
  }
}

const cancelAttrSettings = () => {
  isEdit.value = false
  resetValueEditing()
  // try {
  //   await getAttr(idList.value!)
  // } catch {
  //   ElNotification.error('网络错误，请刷新重试')
  // }
}

const editThisValue = (row) => {
  isEdit.value = true
  resetValueEditing()
  attrValueLists.value = JSON.parse(JSON.stringify(row))
}

const removeThisAttr = async (row, index: number) => {
  const res = await reqDeleteAttr(row.id)
  if (res.data.code === 200) {
    ElNotification.success('删除属性成功')
    attrList.value.splice(index, 1)
  } else {
    ElNotification.error('删除属性失败')
  }
}

onMounted(async () => {
  await getCategory1()
})
</script>

<style scoped lang="scss">
// 样式
.attr-container {
  .el-card {
    --el-card-border-color: #7c616c;
  }

  .name-edit {
    display: flex;
    justify-content: left;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;

    .el-input {
      width: 200px;
    }
  }

  .button-operate {
    margin-bottom: 20px;
  }

  .el-table {
    --el-table-border-color: #7c616c;

    // --el-table-header-text-color: #80858e;
    --el-table-header-text-color: #7C616C;
    --el-table-row-hover-bg-color: #DDCAD9;
    --el-table-text-color: #7C616C;

    margin-bottom: 20px;
  }

  .el-button {
    --el-button-bg-color: #DDCAD9;
    --el-button-text-color: #7C616C;
    --el-button-border-color: #7C616C;
    --el-button-hover-bg-color: #F7EBFD;
    --el-button-hover-text-color: #7C616C;
    --el-button-hover-border-color: #7C616C;
    --el-button-active-bg-color: #F6F2FF;
    --el-button-active-border-color: #F6F2FF;

    &.is-disabled {
      color: #ADB5BD;
      background-color: #E9ECEF;
      border-color: #E9ECEF;
    }
  }

  .el-tag {
    --el-tag-bg-color: transparent;

    border-color: #7C616C;
    color: #7C616C;
  }
}
</style>