<template>
  <div>
    <BoardTopBar />
    <main class="overflow-auto">
      <RouterView></RouterView>
    </main>
  </div>
</template>

<script setup>
import BoardTopBar from '@/components/board/BoardTopBar.vue'
</script>

<style lang="scss" scoped></style>
