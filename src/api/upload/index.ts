import request from '@/utils/request.ts'
import type { ResData } from './type'

const uploadFileApi = {
  UPLOADFILE_URL: '/admin/product/fileUpload'
} as const

export const reqUploadFile = (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  return request.post<ResData<string>>(uploadFileApi.UPLOADFILE_URL, formData)
}