export interface Res<T> {
  code: number,
  message: string,
  data: T,
  ok: boolean
}

export interface SkuImageList {
  skuId: number,
  id: number,
  imgName: string,
  imgUrl: string,
  isDefault: string,
  spuImgId: number
}

export interface SkuAttrValueList {
  attrId: number,
  valueId: number,
  valueName: string,
  attrName: string,
  skuId: number,
  id: number
}

export interface SkuSaleAttrValueList {
  saleAttrId: number,
  saleAttrValueId: number,
  saleAttrName: string,
  saleAttrValueName: string,
  skuId: number,
  id: number
}

export interface SkuPagelyListRecords {
  category3Id: number,
  tmId: number,
  skuName: string,
  weight: number,
  price: number,
  skuDesc: string,
  skuDefaultImg: string,
  isSale: number,
  id: number,
  spuId: number,
  skuImageList: SkuImageList[] | null,
  skuAttrValueList: SkuAttrValueList[] | null,
  skuSaleAttrValueList: SkuSaleAttrValueList[] | null
}

export interface SkuPagelyListData {
  total: number,
  size: number,
  current: number,
  pages: number,
  searchCount: boolean,
  records: SkuPagelyListRecords[]
}

export type GetPagelySkuListRes = Res<SkuPagelyListData>

export type OnOrCancelSaleRes = Res<object>

export type GetInfoRes = Res<SkuPagelyListRecords>

export type DeleteSkuRes = Res<object>
