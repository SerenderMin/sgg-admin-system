import { defineStore } from "pinia"
import { ref } from 'vue'

export const useFoldStore = defineStore('FoldStore', () => {
  const isExpand = ref(false)
  return { isExpand }
})