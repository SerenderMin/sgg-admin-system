// menu-routes.ts
import type { RouteRecordRaw } from 'vue-router'

// --- 动态导入具体的视图组件 (请根据你实际的文件路径进行修改) ---
const HomeView = () => import('@/views/Home/index.vue')
const DataScreenView = () => import('@/views/DataScreen/index.vue')

// 权限管理
const UserView = () => import('@/views/Acl/User/index.vue')
const RoleView = () => import('@/views/Acl/Role/index.vue')
const MenuView = () => import('@/views/Acl/Menu/index.vue')

// 商品管理
const BrandView = () => import('@/views/Product/Brand/index.vue')
const AttrView = () => import('@/views/Product/Attr/index.vue')
const SpuView = () => import('@/views/Product/Spu/index.vue')
const SkuView = () => import('@/views/Product/Sku/index.vue')

const menuRoutes: RouteRecordRaw[] = [
  {
    path: '/home',
    name: 'HomePage',
    component: HomeView,
    meta: { title: '首页', icon: 'User' }
  },
  {
    path: 'screen',
    name: 'DataScreen',
    component: DataScreenView,
    meta: { title: '数据大屏', icon: 'DataBoard', fullScreen: true }
  },
  {
    path: 'acl',
    name: 'Acl',
    // 目录路由不需要 component，但要重定向到第一个子路由
    redirect: '/acl/user',
    meta: { title: '权限管理', icon: 'Lock', dynamic: true },
    children: [
      {
        path: 'user', // 子路由不要加 /，会自动拼接成 /acl/user
        name: 'User',
        component: UserView,
        meta: { title: '用户管理', icon: 'User' }
      },
      {
        path: 'role',
        name: 'Role',
        component: RoleView,
        meta: { title: '角色管理', icon: 'UserFilled' }
      },
      {
        path: 'menu',
        name: 'Permission',
        component: MenuView,
        meta: { title: '菜单管理', icon: 'Grid' }
      }
    ]
  },
  {
    path: 'product',
    name: 'Product',
    redirect: '/product/brand',
    meta: { title: '商品管理', icon: 'ShoppingBag', dynamic: true },
    children: [
      {
        path: 'brand',
        name: 'TradeMark',
        component: BrandView,
        meta: { title: '品牌管理', icon: 'ShoppingCart' }
      },
      {
        path: 'attr',
        name: 'Attr',
        component: AttrView,
        meta: { title: '属性管理', icon: 'User' }
      },
      {
        path: 'spu',
        name: 'Spu',
        component: SpuView,
        meta: { title: 'SPU管理', icon: 'Grid' }
      },
      {
        path: 'sku',
        name: 'Sku',
        component: SkuView,
        meta: { title: 'SKU管理', icon: 'Grid' }
      }
    ]
  }
]

export default menuRoutes