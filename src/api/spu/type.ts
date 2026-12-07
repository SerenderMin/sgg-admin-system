export interface Res<T> {
  code: number,
  message: string,
  data: T,
  ok: boolean
}

export interface SpuImageList {
  spuId?: number,
  id?: number,
  imgName: string,
  imgUrl: string
}

export interface SpuSaleAttrValueList {
  saleAttrValueName: string,
  baseSaleAttrId: number,
  spuId?: number,
  id?: number
}

export interface SpuSaleAttrList {
  baseSaleAttrId: number,
  saleAttrName: string,
  spuId?: number,
  id?: number,
  spuSaleAttrValueList: SpuSaleAttrValueList[]
}

export interface SpuPagelyListRecords {
  createTime: string,
  updateTime: string,
  spuName: string,
  description: string,
  category3Id: number,
  tmId: number,
  spuImageList: SpuImageList[] | null,
  spuSaleAttrList: SpuSaleAttrList[] | null,
  id?: number,
}

export interface SpuPagelyListData {
  total: number,
  size: number,
  current: number,
  pages: number,
  searchCount: boolean,
  records: SpuPagelyListRecords[] | null
}

export interface SpuAllSaleAttrData {
  id: number,
  name: string
}

export interface SaveOrUpdateThisSpuParams {
  createTime?: string,
  updateTime?: string,
  spuName: string,
  description: string,
  category3Id: number,
  tmId: number,
  spuImageList: SpuImageList[],
  spuSaleAttrList: SpuSaleAttrList[],
  id?: number,
}

export type GetPagelySpuListRes = Res<SpuPagelyListData>

export type GetSpuImageListRes = Res<SpuImageList[]>

export type GetAllSaleAttr = Res<SpuAllSaleAttrData[]>

export type GetThisSaleAttrRes = Res<SpuSaleAttrList[]>

export type SaveOrUpdateThisSpuRes = Res<null>

export type DeleteThisSpuRes = Res<null>
