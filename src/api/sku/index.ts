import request from '@/utils/request'
import type { GetPagelySkuListRes, OnOrCancelSaleRes, GetInfoRes, DeleteSkuRes } from './type'

const SkuApi = {
  PAGE_SKU_LIST: '/admin/product/list',
  CANCEL_SALE: '/admin/product/cancelSale',
  ON_SALE: '/admin/product/onSale',
  SKU_INFO: '/admin/product/getSkuInfo',
  DELETE_SKU: '/admin/product/deleteSku'
} as const

export const reqSkuPaeglyList = (page: number, size: number) => request.get<GetPagelySkuListRes>(SkuApi.PAGE_SKU_LIST + `/${page}/${size}`)

export const reqCancelSale = (id: number) => request.get<OnOrCancelSaleRes>(SkuApi.CANCEL_SALE + `/${id}`)

export const reqOnSale = (id: number) => request.get<OnOrCancelSaleRes>(SkuApi.ON_SALE + `/${id}`)

export const reqThisSkuInfo = (id: number) => request.get<GetInfoRes>(SkuApi.SKU_INFO + `/${id}`)

export const reqDeleteSku = (id: number) => request.delete<DeleteSkuRes>(SkuApi.DELETE_SKU + `/${id}`)
