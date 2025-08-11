import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAccessStore = defineStore('access', () => {
  const access = ref('')
  const getter = (access) => access.value
  const setter = (input) => {
    access.value = input
  }
  const reset = () => {
    this.setter('')
  }

  return { getter, setter, reset }
})
