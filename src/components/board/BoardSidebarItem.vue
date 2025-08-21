<template>
  <RouterLink :to="{ name: 'BoardPosts', params: { id: board.id } }">
    <div>{{ board.name }}</div>
  </RouterLink>
</template>

<script setup>
const props = defineProps({
  board: {
    type: Object,
    required: true,
    validator: (v) => v && typeof v.id === 'number' && typeof v.name === 'string',
  },
})
</script>

<style lang="scss" scoped></style>
