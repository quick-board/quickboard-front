<template>
  <div class="m-1 transition-colors duration-500 ease-in-out hover:bg-green-300">
    <RouterLink :to="boardPath">
      <div class="flex justify-startn pl-3">{{ board.name }}</div>
    </RouterLink>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  board: {
    type: Object,
    required: true,
    validator: (v) => v && typeof v.id === 'number' && typeof v.name === 'string',
  },
})

const boardPath = computed(() => '/boards/' + props.board.id + '/posts')
</script>

<style lang="scss" scoped></style>
