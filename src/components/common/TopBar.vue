<template>
  <div class="grid grid-cols-5">
    <div class="col-span-1">
      <div v-if="$slots.left">
        <slot name="left"></slot>
      </div>
    </div>

    <div class="col-span-3">
      <div v-if="$slots.center">
        <slot name="center"></slot>
      </div>
    </div>

    <div class="col-span-1">
      <div v-if="$slots.right">
        <slot name="right"></slot>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped></style>
