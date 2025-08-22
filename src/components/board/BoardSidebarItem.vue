<template>
  <div class="m-1 transition-colors duration-500 ease-in-out hover:bg-green-300">
    <RouterLink :to="{ name: 'BoardPosts', params: { boardId: board.id } }">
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
