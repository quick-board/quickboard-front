<template>
  <div class="flex justify-center items-center w-screen h-screen -translate-y-50">
    <login-form v-model:username="username" v-model:password="password" @submit="submitHandle" />
  </div>
</template>

<script setup>
import LoginForm from '@/components/login/LoginForm.vue'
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
  router.back() //새로고침 해야할듯
}

const loginApi = useAxios(
  { url: '/api/auth/login', method: 'post' },
  { immediate: false, registerWatch: false, onSuccess },
)

const submitHandle = () => {
  loginApi.execute({ username: username.value, password: password.value })
}
</script>

<style lang="scss" scoped></style>
