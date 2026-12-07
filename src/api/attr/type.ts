export interface CategoryRes<T = unknown> {
  code: number,
  message: object,
  data: T,
  ok: boolean
}

export interface Category1Data {
  name: string,
  id: number
}

export interface Category2Data extends Category1Data {
  category1Id: number
}

export interface Category3Data extends Category2Data {
  category2Id: number
}

export type AttrValue = {
  valueName: string,
  attrId: number,
  id: number,
  isLook?: boolean
}

export interface AttrData {
  createTime?: string,
  updateTime?: string,
  attrName: string | null,
  categoryId: number | null,
  categoryLevel: number | null,
  id?: number,
  attrValueList: AttrValue[]
}
