<template>
  <AppList :items="sidebarItems" :listType="listType">
    <template #item="itemWithIndex">
      <slot name="sidebarItem" v-bind="itemWithIndex"></slot>
    </template>
  </AppList>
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
