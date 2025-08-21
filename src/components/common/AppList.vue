<template>
  <component :is="listType">
    <li v-for="(item, index) in items" :key="index">
      <slot name="item" v-bind="{ item, index }"></slot>
    </li>
  </component>
</template>

<script setup>
const props = defineProps({
  listType: {
    type: String,
    required: true,
    validator: (v) => ['ul', 'ol'].includes(v),
  },
  items: {
    type: Array,
    required: true,
  },
})
</script>

<style lang="scss" scoped></style>
