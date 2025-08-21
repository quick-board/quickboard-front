<template>
  <div class="bg-white m-1">
    <RouterLink :to="{ name: 'BoardPosts', params: { id: board.id } }">
      <div class="flex justify-startn pl-3">{{ board.name }}</div>
    </RouterLink>
  </div>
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
