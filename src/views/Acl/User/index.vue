<template>
  <div class="user-container">
    <el-card shadow="hover" style="width: 100%; margin-bottom: 12px;">
      <span>用户名：</span>
      <el-input placeholder="请输入用户名" style="width: 140px; margin-right: 20px;" />
      <el-button type="primary" :icon="Search">搜索</el-button>
      <el-button type="primary">重置</el-button>
    </el-card>
    <el-card shadow="hover" style="width: 100%;">
      <el-button type="primary" @click="addUser" v-permission="'btn.User.ad'">添加用户</el-button>
      <el-button type="primary" @click="deleteUsers" v-permission="'btn.User.remove'">批量删除</el-button>
      <el-table border :data="userInfoPage" style="width: 100%; margin: 12px 0;" ref="userTableRef">
        <el-table-column type="selection" width="40" align="center" />
        <el-table-column type="index" label="序号" width="55" align="center" />
        <el-table-column prop="id" label="用户ID" width="80" />
        <el-table-column prop="username" label="用户名" width="120" />
        <el-table-column prop="name" label="用户昵称" width="120" />
        <el-table-column prop="roleName" label="用户角色" width="120" />
        <el-table-column prop="createTime" label="创建时间" width="160" />
        <el-table-column prop="updateTime" label="更新时间" width="160" />
        <el-table-column fixed="right" label="操作" min-width="270">
          <template #default="{ row }">
            <el-button type="primary" :icon="User" size="small" @click="assignRoles(row)"
              v-permission="'btn.User.assgin'">
              分配角色
            </el-button>
            <el-button type="primary" :icon="Edit" size="small" @click="updateUser(row)"
              v-permission="'btn.User.update'">编辑</el-button>
            <el-button type="primary" :icon="Delete" size="small" @click="deleteThisUser(row)"
              v-permission="'btn.User.remove'">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :page-sizes="[3, 6, 9, 12]"
        background layout="prev, pager, next, jumper, ->, sizes, total" :total="total" @size-change="handleSizeChange"
        @current-change="handleCurrentChange" />
    </el-card>
    <el-drawer v-model="openDrawer" direction="rtl">
      <template #header>
        <h4>{{ userFormSelection.id ? '编辑用户' : '添加用户' }}</h4>
      </template>
      <template #default>
        <el-form :model="userFormSelection" ref="ruleFormRef" label-width="80" style="max-width: 600" :rules="rules">
          <el-form-item label="用户名" prop="username">
            <el-input v-model="userFormSelection.username" placeholder="请输入用户名" />
          </el-form-item>
          <el-form-item label="用户昵称" prop="name">
            <el-input v-model="userFormSelection.name" placeholder="请输入用户昵称" />
          </el-form-item>
          <el-form-item label="用户密码" v-if="!userFormSelection.id" prop="password">
            <el-input v-model="userFormSelection.password" placeholder="请输入用户密码" />
          </el-form-item>
          <el-form-item>
            <el-button @click="cancelSubmit">取消</el-button>
            <el-button type="primary" @click="onSubmit">确定</el-button>
          </el-form-item>
        </el-form>
      </template>
    </el-drawer>
    <el-drawer v-model="openRoleDrawer" direction="rtl">
      <template #header>
        <h4>分配角色（职位）</h4>
      </template>
      <template #default>
        <el-form :model="[]" label-width="80" style="max-width: 600px">
          <el-form-item label="用户姓名">
            <el-input :value="assignRoleUsername" disabled />
          </el-form-item>
          <el-form-item label="职位列表">
            <el-checkbox v-model="checkAll" :indeterminate="isIndeterminate" @change="handleCheckAllChange">
              全选
            </el-checkbox>
            <el-checkbox-group v-model="checkedRoles" @change="handleCheckedRolesChange">
              <el-checkbox v-for="item in allRoleList" :key="item" :label="item" :value="item">
                {{ item }}
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>
        </el-form>
      </template>
      <template #footer>
        <el-button @click="cancelUpdateRole">取消</el-button>
        <el-button type="primary" @click="submitUpdateRole">确定</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { getPageUserInfo, AddOrUpdateUser, reqDeleteThisUser, reqUpdateRole, reqAllRoles, deleteTheseUsers } from '@/api/acl/user'
import type { UserInfoRecords, AddOrUpdateUserParam, AllRolesList } from '@/api/acl/user/type'
import { Delete, Edit, Search, User } from '@element-plus/icons-vue';
import { useUserStore } from '@/store/useUser';
import { ElMessage, ElMessageBox, type FormInstance, type FormRules, type CheckboxValueType, type TableInstance } from 'element-plus';
defineOptions({
  name: 'UserPage'
})

// const test = [{
//   a: 'a',
//   b: 'a',
//   c: 'a',
//   d: 'a',
//   e: 'a',
//   f: 'a',
//   g: 'a',
// }]

const userStore = useUserStore()

const currentPage = ref<number>(1)

const pageSize = ref<number>(3)

const total = ref<number>(0)

const userInfoPage = ref<UserInfoRecords[]>([])

const openDrawer = ref<boolean>(false)

let isEditNowUser: boolean = false

const ruleFormRef = ref<FormInstance>()

const userTableRef = ref<TableInstance>()

const openRoleDrawer = ref<boolean>(false)

const assignRoleUsername = ref<string>('')

let thisAssignUserId: number = 0

let allRoleLists: AllRolesList[] = []

const userFormSelection = ref<AddOrUpdateUserParam>(
  {
    id: undefined,
    username: '',
    name: '',
    password: undefined
  }
)

// 表单校验器的显式类型，替代 any（Element Plus 还会传 source / options，这里只用前三个）
type ValidateCallback = (error?: string | Error) => void
type FormValidator = (rule: unknown, value: string, callback: ValidateCallback) => void

const validateUsername: FormValidator = (_rule, value, callback) => {
  if (/^[a-zA-Z][a-zA-Z0-9_]{3,7}$/.test(value)) {
    callback()
  } else {
    callback(new Error('请输入3-7位大小写字母或数字'))
  }
}

const validateName: FormValidator = (_rule, value, callback) => {
  if (/^[a-zA-Z][a-zA-Z0-9_]{3,7}$/.test(value)) {
    callback()
  } else {
    callback(new Error('请输入3-7位大小写字母或数字'))
  }
}

const validatePassword: FormValidator = (_rule, value, callback) => {
  if (value.length < 4 || value.length > 10) {
    callback(new Error('请输入4-10位的密码'))
  } else {
    callback()
  }
}

const rules = reactive<FormRules<AddOrUpdateUserParam>>({
  username: [
    { required: true, message: '请键入用户名', trigger: 'blur' },
    { validator: validateUsername, trigger: 'blur' }],
  name: [
    { required: true, message: '请键入用户昵称', trigger: 'blur' },
    { validator: validateName, trigger: 'blur' }],
  password: [
    { required: true, message: '请键入密码', trigger: 'blur' },
    { validator: validatePassword, trigger: 'blur' }]
})

const initSelection = () => {
  userFormSelection.value = {
    id: undefined,
    username: '',
    name: '',
    password: undefined
  }
}

const resetRules = () => {
  ruleFormRef.value?.clearValidate(['username'])
  ruleFormRef.value?.clearValidate(['name'])
  ruleFormRef.value?.clearValidate(['password'])
}

const getPagelyUserInfo = async () => {
  const res = await getPageUserInfo(currentPage.value, pageSize.value)
  if (res.data.code !== 200) {
    ElMessage.error('获取分页用户信息失败')
    return
  }
  total.value = res.data.data.total
  userInfoPage.value = res.data.data.records
}

const handleSizeChange = async () => {
  currentPage.value = 1
  await getPagelyUserInfo()
}

const handleCurrentChange = async () => {
  await getPagelyUserInfo()
}

const addUser = () => {
  openDrawer.value = true
  initSelection()
  resetRules()
}

const updateUser = (row: UserInfoRecords) => {
  openDrawer.value = true

  isEditNowUser = false
  initSelection()
  const { id, name, username } = row
  userFormSelection.value = { id, name, username }
  if (username === userStore.username) isEditNowUser = true
  resetRules()
}

const onSubmit = async () => {
  await ruleFormRef.value?.validateField(['username'])
  await ruleFormRef.value?.validateField(['name'])
  if (!userFormSelection.value.id) {
    await ruleFormRef.value?.validateField(['password'])
  }
  const res = await AddOrUpdateUser(userFormSelection.value)
  if (res.data.code !== 200) {
    ElMessage.error('操作失败，请检查网络后重试')
    openDrawer.value = false
    return
  }
  let msg: string = userFormSelection.value.id ? '编辑用户信息成功' : '新用户创建成功'
  openDrawer.value = false
  if (userFormSelection.value.id) {
    if (isEditNowUser) {
      userStore.setProfile(userFormSelection.value.username)
    }
    await handleCurrentChange()
  } else {
    await handleSizeChange()
  }
  ElMessage.success(msg)
}

const cancelSubmit = () => {
  openDrawer.value = false
}

const deleteThisUser = async (row: UserInfoRecords) => {
  if (row.username === userStore.username) { return ElMessage.error('不可删除当前用户') }
  const { id, username } = row
  const res = await reqDeleteThisUser(id)
  if (res.data.code !== 200) {
    ElMessage.error('删除用户失败')
    return
  }
  ElMessage.success(`删除用户${username}成功`)
  await handleSizeChange()
}

const assignRoles = async (row: UserInfoRecords) => {
  openRoleDrawer.value = true
  const { id, username } = row
  assignRoleUsername.value = username
  thisAssignUserId = id

  const res = await reqAllRoles(id)
  if (res.data.code !== 200) {
    ElMessage.error(`修改${username}角色失败`)
    return
  }
  allRoleLists = res.data.data.allRolesList
  allRoleList = allRoleLists.map((v) => v.roleName)
  checkedRoles.value = res.data.data.assignRoles.map((v) => v.roleName)
}

const checkAll = ref(false)
const isIndeterminate = ref(true)
const checkedRoles = ref<string[]>([])
let allRoleList: string[] = []

const handleCheckAllChange = (val: CheckboxValueType) => {
  checkedRoles.value = val ? allRoleList : []
  isIndeterminate.value = false
}
const handleCheckedRolesChange = (value: CheckboxValueType[]) => {
  const checkedCount = value.length
  checkAll.value = checkedCount === allRoleList.length
  isIndeterminate.value = checkedCount > 0 && checkedCount < allRoleList.length
}

const cancelUpdateRole = () => {
  openRoleDrawer.value = false
}

const submitUpdateRole = async () => {
  const roleIdList = checkedRoles.value.map((v) => {
    return allRoleLists.find((i) => i.roleName === v)?.id ?? 0
  })
  try {
    await reqUpdateRole({ userId: thisAssignUserId, roleIdList })
    ElMessage.success(`给${assignRoleUsername.value}分配角色成功`)
    await handleCurrentChange()
  } catch {
    ElMessage.error(`给${assignRoleUsername.value}分配角色失败`)
  } finally {
    openRoleDrawer.value = false
  }
}
const getSelectedUsers = (): UserInfoRecords[] =>
  (userTableRef.value?.getSelectionRows() ?? []) as unknown as UserInfoRecords[]
const deleteUsers = async () => {
  const rows = getSelectedUsers()
  if (rows.length === 0) return ElMessage.warning('请至少选择一个用户')
  if (rows.some((r: UserInfoRecords) => r.username === userStore.username)) {
    return ElMessage.error('不能删除当前登录用户')
  }
  try {
    await ElMessageBox.confirm(`确定删除选中的 ${rows.length} 个用户吗？`, '批量删除', {
      type: 'warning',
      confirmButtonText: '删除',
      cancelButtonText: '取消'
    })
  } catch {
    return
  }
  try {
    await deleteTheseUsers(rows.map((r: UserInfoRecords) => r.id))
    ElMessage.success(`已删除 ${rows.length} 个用户`)
    if (rows.length >= userInfoPage.value.length && currentPage.value > 1) {
      currentPage.value -= 1
    }
    await getPagelyUserInfo()
  } catch {
    // 拦截器自会处理
  }
}

onMounted(async () => {
  await handleCurrentChange()
})

</script>

<style scoped lang="scss">
// 样式
</style>