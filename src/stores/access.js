import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useAccessStore = defineStore('access', () => {
  const access = ref('')
  const bearerAccess = (access) => computed(() => 'Bearer:' + access.value)
  const getter = (access) => access
  const setter = (input) => {
    access.value = input
  }

  return { bearerAccess, getter, setter }
})
