import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { jwtDecode } from 'jwt-decode'

export const useAccessStore = defineStore(
  'access',
  () => {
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
    const isEmpty = () => !access?.value?.trim()

    const isValidated = computed(() => {
      if (isEmpty()) {
        return false
      }

      try {
        const decoded = jwtDecode(getter())

        if (typeof decoded.exp === 'number' && Math.floor(Date.now() / 1000) >= decoded.exp) {
          return false
        }

        return true
      } catch (error) {
        console.log('잘못된 액세스 토큰 형식', access.value)
        return false
      }
    })

    const details = computed(() => {
      if (!isValidated.value) {
        return null
      }

      const decoded = jwtDecode(access.value)

      return {
        userId: decoded.sub,
        role: decoded.role,
        accountState: decoded.account_state,
        profileId: decoded.profile_id,
        nickname: decoded.nickname,
      }
    })

    return { access, getter, setter, reset, isValidated, details }
  },
  {
    persist: {
      key: 'accessX',
      storage: localStorage,
      paths: ['access'], //저장할 필드
    },
  },
)
