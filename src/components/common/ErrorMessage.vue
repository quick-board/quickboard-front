<template>
  <p
    class="text-sm leading-5 text-red-600 dark:text-red-400 mt-1 break-words"
    role="status"
    aria-live="polite"
  >
    {{ message }}
  </p>
</template>

<script setup>
const props = defineProps({
  message: {
    type: String,
    default: () => '에러가 발생했습니다.',
  },
})
</script>
