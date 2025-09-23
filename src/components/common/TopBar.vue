<template>
  <div
    class="grid grid-cols-5 items-center gap-2 rounded-xl border border-slate-200/70 bg-white/70 px-3 py-2 shadow-sm sm:px-4 sm:py-3 dark:border-slate-700/60 dark:bg-slate-800/60"
  >
    <div class="col-span-1">
      <div v-if="$slots.left" class="min-w-0">
        <slot name="left"></slot>
      </div>
    </div>

    <div class="col-span-3">
      <div v-if="$slots.center" class="min-w-0 text-center">
        <slot name="center"></slot>
      </div>
    </div>

    <div class="col-span-1">
      <div v-if="$slots.right" class="flex justify-end">
        <slot name="right"></slot>
      </div>
    </div>
  </div>
</template>

<script setup></script>
<style lang="scss" scoped></style>
