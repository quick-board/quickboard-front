<template>
  <div class="flex" @click.prevent.stop="clickOnProfilePage">
    <p>{{ nickname }}</p>
  </div>
</template>

<script setup>
const props = defineProps({
  profileId: {
    type: [String, Number],
    default: null,
  },
  nickname: {
    type: String,
    default: '익명',
  },
})
</script>

<style lang="scss" scoped></style>
