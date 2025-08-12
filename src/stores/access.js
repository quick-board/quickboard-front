import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAccessStore = defineStore('access', () => {
  const access = ref('')
  function getter() {
    return access.value
  }
  function setter(input) {
    access.value = input
  }
  function reset() {
    setter('')
  }

  return { getter, setter, reset }
})
