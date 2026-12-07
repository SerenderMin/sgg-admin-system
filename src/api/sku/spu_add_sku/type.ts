interface Res<U, T> {
  code: number,
  message: U,
  data: T,
  ok: boolean
}

export interface SkuImageList {
  id?: number,
  skuId?: number,
  imgName: string,
  imgUrl: string,
  spuImgId?: number,
  isDefault?: number
}

export interface SkuAttrValueList {
  id?: number,
  attrId: number,
  valueId: number,
  valueName: string,
  attrName: string,
  skuId?: number
}

export interface SkuSaleAttrValueList {
  id?: number,
  saleAttrId: number,
  saleAttrValueId: number,
  saleAttrName: string,
  saleAttrValueName: string,
  skuId?: number
}

export interface SpuAddSkuP {
  id?: number,
  category3Id: string,
  tmId: string,
  skuName: string,
  weight: string,
  price: string,
  skuDesc: string,
  skuDefaultImg: string,
  isSale: number,
  spuId: string,
  skuImageList: SkuImageList[],
  skuAttrValueList: SkuAttrValueList[],
  skuSaleAttrValueList: SkuSaleAttrValueList[]
}

export type SpuAddSkuRes = Res<object, SpuAddSkuP>