<template>
  <div class="mx-1 my-0.5">
    <RouterLink
      :to="boardPath"
      class="group relative flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-slate-200 dark:hover:bg-slate-800/70"
    >
      <span
        class="pointer-events-none absolute inset-y-1 left-0 w-1 rounded-r bg-emerald-500 opacity-0 transition-opacity duration-150 group-hover:opacity-100 [aria-current='page']:opacity-100"
      ></span>

      <span
        class="inline-block size-1.5 rounded-full bg-slate-300 group-hover:bg-emerald-500 [aria-current='page']:bg-emerald-500"
        aria-hidden="true"
      ></span>

      <div class="truncate">
        {{ board.name }}
      </div>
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
