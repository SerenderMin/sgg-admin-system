export interface ResData<T = unknown> {
  code: number,
  message: object,
  data: T,
  ok: boolean
}