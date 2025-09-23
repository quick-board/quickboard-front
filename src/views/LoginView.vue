<template>
  <div
    class="min-h-screen w-screen bg-slate-50/60 dark:bg-slate-900 flex items-center justify-center px-3"
  >
    <div
      class="w-full max-w-md rounded-2xl border border-slate-200/70 bg-white/80 p-4 sm:p-6 shadow-sm dark:border-slate-700/60 dark:bg-slate-800/70"
    >
      <login-form v-model:username="username" v-model:password="password" @submit="submitHandle" />
    </div>
  </div>
</template>

<script setup>
import LoginForm from '@/components/auth/LoginForm.vue'
import useAxios from '@/composables/useAxios'
import { useAccessStore } from '@/stores/access'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')

const store = useAccessStore()
const { setter } = store

const router = useRouter()

const onSuccess = (response) => {
  const token = response?.data?.accessToken
  console.log('access=', token)
  setter(token)
  router.back()
}

const onError = () => {
  console.log('로그인 실패')
  alert('아이디 또는 비밀번호가 일치하지 않습니다')
}

const loginApi = useAxios(
  { url: '/api/auth/login', method: 'post' },
  { immediate: false, registerWatch: false, onSuccess, onError },
)

const submitHandle = () => {
  loginApi.execute({ username: username.value, password: password.value })
}
</script>

<style lang="scss" scoped></style>
