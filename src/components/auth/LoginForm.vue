<template>
  <form
    id="loginForm"
    @submit.prevent="$emit('submit')"
    method="post"
    class="flex flex-col p-3 w-1/3"
    novalidate
  >
    <base-input
      class="flex-2 p-1 m-1 border rounded-md"
      :attrs="usernameAttrs"
      v-model="username"
    />
    <base-input
      class="flex-2 p-1 m-1 border rounded-md"
      :attrs="passwordAttrs"
      v-model="password"
    />
    <button
      class="p-3 m-3 border rounded-md transition-colors duration-500 ease-in-out hover:bg-green-300"
      type="submit"
    >
      로그인
    </button>
  </form>
</template>
<script setup>
import BaseInput from '@/components/common/BaseInput.vue'

const usernameAttrs = {
  id: 'username',
  type: 'text',
  name: 'username',
  placeholder: 'username',
  autocomplete: 'username',
}
const passwordAttrs = {
  id: 'password',
  type: 'password',
  name: 'password',
  placeholder: 'password',
  autocomplete: 'current-password',
}

const emits = defineEmits(['submit'])

const username = defineModel('username')
const password = defineModel('password')
</script>

<style lang="scss" scoped></style>
