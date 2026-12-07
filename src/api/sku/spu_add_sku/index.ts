import request from '@/utils/request'
import type { SpuAddSkuP, SpuAddSkuRes } from './type'

const SpuAddSkuApi = {
  SpuAddSku: '/admin/product/saveSkuInfo'
} as const

export const reqSpuAddSku = (data: SpuAddSkuP) => request.post<SpuAddSkuRes>(SpuAddSkuApi.SpuAddSku, data)