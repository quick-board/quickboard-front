<template>
  <div class="flex">
    <label class="sr-only">{{ attrs.name }}</label>
    <input class="flex-1" v-bind="attrs" v-model="model" />
  </div>
</template>

<script setup>
const props = defineProps({
  attrs: {
    type: Object,
    default: () => ({
      id: 'input',
      type: 'text',
      name: 'unknown',
    }),
  },
})
const model = defineModel()
</script>

<style lang="scss" scoped></style>
