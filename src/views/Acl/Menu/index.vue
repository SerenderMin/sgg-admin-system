<template>
  <div class="menu-container">
    <el-card style="width: 100%" shadow="hover">
      <el-table :data="menusData" style="width: 100%" row-key="id" border default-expand-all>
        <el-table-column prop="name" label="名称" width="180" />
        <el-table-column prop="code" label="权限值" width="220" />
        <el-table-column prop="updateTime" label="修改时间" />
        <el-table-column prop="updateTime" label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" :disabled="row.level === 4" @click="addRight(row)"
              v-permission="'btn.Permission.add'">
              {{ row.level === 3 ? '添加功能' : '添加菜单' }}
            </el-button>
            <el-button type="primary" size="small" :disabled="row.level === 1" @click="editRight(row)"
              v-permission="'btn.Permission.update'">编辑</el-button>
            <el-button type="primary" size="small" :disabled="row.level === 1" @click="deleteMenu(row)"
              v-permission="'btn.Permission.remove'">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <el-dialog v-model="showDialog" :title="dialogForm.id ? '编辑菜单' : '添加菜单'" width="500">
      <el-form :model="dialogForm" :rules="rules" ref="dialogFormRef">
        <el-form-item label="菜单名称" label-width="auto" prop="name">
          <el-input v-model="dialogForm.name" autocomplete="off" placeholder="请输入菜单名称" />
        </el-form-item>
        <el-form-item label="菜单权限" label-width="auto" prop="code">
          <el-input v-model="dialogForm.code" autocomplete="off" placeholder="请输入菜单权限" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showDialog = false">取消</el-button>
          <el-button type="primary" @click="submitDialog">
            确定
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, reactive, nextTick } from 'vue';
import { reqGetMenus, reqAddUpdateRight, reqDeleteMenu } from '@/api/acl/menu'
import type { MenuRecord, AddUpdateRightParam } from '@/api/acl/menu/type'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus';

defineOptions({
  name: 'MenuPage'
})

const menusData = ref<MenuRecord[]>([])

const showDialog = ref<boolean>(false)

const dialogFormRef = ref<FormInstance>()

const rules = reactive<FormRules<typeof dialogForm>>({
  name: [
    { required: true, message: '请键入菜单名', trigger: 'blur' },
    { pattern: /^[\p{Script=Han}A-Za-z\-_.]{2,6}$/u, trigger: 'blur', message: '2-6 个中文、英文或 - _ .' }
  ],
  code: [
    { required: true, message: '请键入菜单权限', trigger: 'blur' },
    { pattern: /^[A-Za-z\-_.]{2,12}$/u, trigger: 'blur', message: '2-12 个中文、英文或 - _ .' }
  ],
})

const dialogForm = ref<AddUpdateRightParam>({
  name: '',
  pid: 0,
  code: '',
  level: 0
})

const getMenus = async () => {
  try {
    const res = await reqGetMenus()
    menusData.value = res.data.data
  } catch {
    ElMessage.error('获取权限列表失败')
  }
}

const resetDialogForm = () => {
  dialogForm.value = {
    name: '',
    pid: 0,
    code: '',
    level: 0
  }
}

const addRight = async (row: MenuRecord) => {
  resetDialogForm()
  const { pid, level } = row
  dialogForm.value.pid = pid
  dialogForm.value.level = level + 1
  showDialog.value = true

  await nextTick()
  dialogFormRef.value?.clearValidate()
}

const editRight = async (row: MenuRecord) => {
  resetDialogForm()
  const { id, name, pid, code, level, type } = row
  dialogForm.value = { id, name, pid, code, level, type }
  showDialog.value = true

  await nextTick()
  dialogFormRef.value?.clearValidate()
}

const submitDialog = async () => {
  try {
    await dialogFormRef.value?.validateField(['name'])
    await dialogFormRef.value?.validateField(['code'])
  } catch {
    return
  }

  await dialogFormRef.value?.validateField(['code'])
  try {
    await reqAddUpdateRight(dialogForm.value)
    const msg = dialogForm.value.id ? '修改菜单成功' : '添加菜单成功'
    ElMessage.success(msg)
    showDialog.value = false
  } catch {
    return
  }
  await getMenus()
}

const deleteMenu = async (row: MenuRecord) => {
  const { id, name } = row
  try {
    await reqDeleteMenu(id)
    ElMessage.success(`删除 ${name} 成功`)
  } catch {
    ElMessage.error(`删除 ${name} 失败`)
    return
  }
  await getMenus()
}

onMounted(async () => {
  await getMenus()
})

</script>

<style scoped lang="scss">
// 样式
</style>