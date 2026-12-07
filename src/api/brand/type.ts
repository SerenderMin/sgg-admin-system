export interface ResData<T = unknown> {
  code: number,
  message: object,
  data: T,
  ok: boolean
}

export type Records = {
  createTime: string
  updateTime: string
  tmName: string
  logoUrl: string
  id: number
}

export interface BrandPageData {
  records: Records[],
  total: number,
  size: number,
  current: number,
  pages: number,
  searchCount: boolean
}

export interface BrandDialogForm {
  id: number | null,
  tmName: string,
  logoUrl: string
}