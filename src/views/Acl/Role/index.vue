<template>
  <div class="role-container">
    <el-card shadow="hover" style="width: 100%; margin-bottom: 12px;">
      <span>用户名：</span>
      <el-input placeholder="请输入角色名" style="width: 140px; margin-right: 20px;" v-model="searchRoleName" />
      <el-button type="primary" :icon="Search" :disabled="searchRoleName ? false : true"
        @click="searchRole">搜索</el-button>
      <el-button type="primary" @click="resetSearch">重置</el-button>
    </el-card>
    <el-card shadow="hover" style="width: 100%;">
      <el-button type="primary" :icon="Plus" @click="addRole" v-permission="'btn.Role.add'">添加角色</el-button>
      <el-table border :data="pageRoles" style="width: 100%; margin: 12px 0;" ref="userTableRef">
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column prop="id" label="ID" width="55" />
        <el-table-column prop="roleName" label="角色名称" width="120" />
        <el-table-column prop="createTime" label="创建时间" width="160" />
        <el-table-column prop="updateTime" label="更新时间" width="160" />
        <el-table-column fixed="right" label="操作" min-width="270">
          <template #default="{ row }">
            <el-button type="primary" :icon="User" size="small" @click="assignRights(row)"
              v-permission="'btn.Role.assgin'">
              分配权限
            </el-button>
            <el-button type="primary" :icon="Edit" size="small" @click="updateRole(row)"
              v-permission="'btn.Role.update'">编辑</el-button>
            <el-button type="primary" :icon="Delete" size="small" @click="deleteRole(row)"
              v-permission="'btn.Role.remove'">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :page-sizes="[5, 8, 12, 15]"
        background layout="prev, pager, next, jumper, ->, sizes, total" :total="total" @size-change="handleSizeChange"
        @current-change="handleCurrentChange" />
    </el-card>
    <el-dialog v-model="showDialog" :title="dialogForm.id ? '编辑角色' : '添加角色'" width="500">
      <el-form :model="dialogForm" :rules="rules" ref="dialogFormRef">
        <el-form-item label="角色名称" label-width="auto" prop="roleName">
          <el-input v-model="dialogForm.roleName" autocomplete="off" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showDialog = false">取消</el-button>
          <el-button type="primary" @click="confirmDialog">
            确定
          </el-button>
        </div>
      </template>
    </el-dialog>
    <el-drawer v-model="openDrawer" direction="rtl">
      <template #header>
        <h4>分配权限</h4>
      </template>
      <template #default>
        <el-tree ref="menuTreeRef" style="max-width: 600px" :data="menuTreeData" show-checkbox default-expand-all
          node-key="id" highlight-current :props="menuTreeProps" />
      </template>
      <template #footer>
        <div style="flex: auto">
          <el-button @click="cancelRights">取消</el-button>
          <el-button type="primary" @click="confirmRights">确定</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive, nextTick } from 'vue'
import { reqPagelyRoleList, reqAddOrUpdateRole, reqDeleteRole } from '@/api/acl/role'
import type { RoleRecords, AddUpdateRoleParam } from '@/api/acl/role/type'
import { reqGetMenus, reqAssignMenus } from '@/api/acl/menu'
import type { MenuRecord } from '@/api/acl/menu/type'
import { ElMessage, type FormInstance, type FormRules, type TreeInstance } from 'element-plus';
import { Search, User, Edit, Delete, Plus } from '@element-plus/icons-vue';

defineOptions({
  name: 'RolePage'
})

const currentPage = ref<number>(1)

const pageSize = ref<number>(5)

const total = ref<number>(0)

const searchRoleName = ref<string>('')

const pageRoles = ref<RoleRecords[]>()

const showDialog = ref<boolean>(false)

const dialogForm = ref<AddUpdateRoleParam>({ roleName: '' })

const openDrawer = ref<boolean>(false)

const menuTreeRef = ref<TreeInstance>()

const roleId = ref<number>(0)

const rules = reactive<FormRules<typeof showDialog>>({
  roleName: [
    { required: true, trigger: 'blur', message: '请键入角色名' },
    {
      pattern: /^[\p{Script=Han}A-Za-z\-_. ]{2,10}$/u, trigger: 'blur', message: '2-10 个中文、英文或 - _ . 空格'
    }
  ]
})

const menuTreeData = ref<MenuRecord[]>([])

const menuTreeProps = {
  label: 'name',
  children: 'children'
}

const resetDialogForm = () => {
  dialogForm.value = { roleName: '' }
}

const dialogFormRef = ref<FormInstance>()

const getPagelyRoleInfo = async () => {
  const res = await reqPagelyRoleList(currentPage.value, pageSize.value)
  if (res.data.code !== 200) {
    ElMessage.error('获取分页角色信息失败')
    return
  }
  total.value = res.data.data.total
  pageRoles.value = res.data.data.records
}

const handleSizeChange = async () => {
  currentPage.value = 1
  await getPagelyRoleInfo()
}

const handleCurrentChange = async () => {
  await getPagelyRoleInfo()
}

const searchRole = async () => {
  try {
    const res = await reqPagelyRoleList(1, pageSize.value, searchRoleName.value)
    pageRoles.value = res.data.data.records
    total.value = res.data.data.total
    ElMessage.success(`查询成功，为您找到${total.value}条数据`)
  } catch {
    ElMessage.error('查询失败')
    return
  }
}

const resetSearch = async () => {
  try {
    searchRoleName.value = ''
    const res = await reqPagelyRoleList(1, pageSize.value)
    pageRoles.value = res.data.data.records
    total.value = res.data.data.total
    ElMessage.success(`重置成功`)
  } catch {
    ElMessage.error('重置失败')
    return
  }
}

const addRole = () => {
  resetDialogForm()
  dialogFormRef.value?.clearValidate()
  showDialog.value = true
}

const updateRole = (row: RoleRecords) => {
  resetDialogForm()
  if (!row.id) { return ElMessage.warning('无效修改') }
  dialogFormRef.value?.clearValidate()
  const { id, roleName, remark } = row
  dialogForm.value = { id, roleName, remark }
  showDialog.value = true
}

const confirmDialog = async () => {
  try {
    await dialogFormRef.value?.validateField(['roleName'])
    await reqAddOrUpdateRole(dialogForm.value)
    // !dialogForm.value.id && (currentPage.value = 1)
    await getPagelyRoleInfo()
  } catch {
    // 拦截器处理
    return
  }
  if (!dialogForm.value.id) currentPage.value = 1
  showDialog.value = false
}

const deleteRole = async (row: RoleRecords) => {
  if (!row.id) return ElMessage.warning('无效角色')
  const { id, roleName } = row
  try {
    await reqDeleteRole(id)
    ElMessage(`删除角色${roleName}成功`)
  } catch {
    return
  }
  await getPagelyRoleInfo()
}

const collectLeafKeys = (records: MenuRecord[], pick: (n: MenuRecord) => boolean) => {
  return records.flatMap((node) => {
    if (node.children?.length) {
      return collectLeafKeys(node.children, pick)
    } else {
      return pick(node)
        ? [node.id]
        : []
    }
  })
}

const assignRights = async (row: RoleRecords) => {
  menuTreeData.value = []
  openDrawer.value = true
  try {
    //
    roleId.value = row.id
    const res = await reqGetMenus(roleId.value)
    menuTreeData.value = res.data.data
  } catch {
    return
  }
  await nextTick()

  const leafKeys = collectLeafKeys(menuTreeData.value, n => n.select)
  menuTreeRef.value?.setCheckedKeys(leafKeys)
}

const confirmRights = async () => {
  const checkNodes = menuTreeRef.value?.getCheckedKeys() ?? []
  const halfCheckedNodes = menuTreeRef.value?.getHalfCheckedKeys() ?? []
  const param = [...checkNodes, ...halfCheckedNodes]

  try {
    await reqAssignMenus(roleId.value, param as number[])
    ElMessage.success('上传角色属性成功')
    openDrawer.value = false
  } catch {
    ElMessage.error('上传失败，请稍后重试')
    return
  }
}

onMounted(async () => {
  await getPagelyRoleInfo()
})
</script>

<style scoped lang="scss">
// 样式
</style>