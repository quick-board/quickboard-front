<template>
  <div class="min-h-dvh flex flex-col">
    <BoardTopBar />
    <main class="overflow-auto flex-1">
      <RouterView></RouterView>
    </main>
  </div>
</template>

<script setup>
import BoardTopBar from '@/components/board/BoardTopBar.vue'
</script>

<style lang="scss" scoped></style>
