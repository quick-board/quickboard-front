<template>
  <div v-if="$slots.header">
    <slot name="header"></slot>
  </div>
  <AppList v-bind="$attrs" :items="sidebarItems" :listType="listType">
    <template #item="itemWithIndex">
      <slot name="sidebarItem" v-bind="itemWithIndex"></slot>
    </template>
  </AppList>
  <div v-if="$slots.footer">
    <slot name="footer"> </slot>
  </div>
</template>

<script setup>
import AppList from '../common/AppList.vue'

const props = defineProps({
  listType: {
    type: String,
    default: 'ul',
  },
  sidebarItems: {
    type: Array,
    default: [],
  },
})
</script>

<style lang="scss" scoped></style>
