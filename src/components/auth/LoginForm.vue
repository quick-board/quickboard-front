<template>
  <form
    id="loginForm"
    @submit.prevent="$emit('submit')"
    method="post"
    novalidate
    class="flex w-full flex-col gap-3"
  >
    <base-input
      :attrs="usernameAttrs"
      v-model="username"
      class="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
    />
    <base-input
      :attrs="passwordAttrs"
      v-model="password"
      class="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
    />

    <button
      type="submit"
      class="mt-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-700 shadow-sm transition-colors duration-200 hover:bg-green-300/80 focus:outline-none focus:ring-2 focus:ring-emerald-500 active:translate-y-px dark:border-slate-700 dark:bg-slate-700 dark:text-slate-100"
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

defineEmits(['submit'])

const username = defineModel('username')
const password = defineModel('password')
</script>

<style lang="scss" scoped></style>
