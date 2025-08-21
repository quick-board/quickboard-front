<template>
  <div class="flex min-h-screen">
    <BoardSidebar class="w-64 bg-gray-200 p-4"></BoardSidebar>
    <router-view class="flex-1 p-6" />
  </div>
</template>

<script setup>
import BoardSidebar from '@/components/board/BoardSidebar.vue'
</script>

<style lang="scss" scoped></style>
