<template>
  <div class="bg-white m-1">
    <RouterLink :to="{ name: menu.RouteName }">
      <div class="flex justify-startn pl-3">{{ menu.name }}</div>
    </RouterLink>
  </div>
</template>

<script setup>
const props = defineProps({
  menu: {
    type: Object,
    required: true,
    validator: (v) => Object.hasOwn(v, 'name') && Object.hasOwn(v, 'routeName'),
  },
})
</script>

<style lang="scss" scoped></style>
