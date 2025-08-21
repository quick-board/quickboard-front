<template>
  <div class="flex min-h-screen">
    <MyPageSidebar class="w-64 bg-gray-200 p-4"></MyPageSidebar>
    <router-view class="flex-1"></router-view>
  </div>
</template>

<script setup>
import MyPageSidebar from '@/components/my_page/MyPageSidebar.vue'
</script>

<style lang="scss" scoped></style>
