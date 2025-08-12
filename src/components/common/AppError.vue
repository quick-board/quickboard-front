<template>
  <div class="text-center text-red-500 py-4">
    {{ message }}
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    default: 'default error message',
  },
})
</script>

<style lang="scss" scoped></style>
