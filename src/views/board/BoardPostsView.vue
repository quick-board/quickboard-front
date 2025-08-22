<template>
  <div>
    <header class="bg-red-300">헤더</header>
    <main class="overflow-auto">
      <PostListPanel :boardId="route.params.boardId"></PostListPanel>
    </main>
    <footer class="bg-yellow-300">푸터</footer>
  </div>
</template>

<script setup>
import PostListPanel from '@/components/post/PostListPanel.vue'
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<style lang="scss" scoped></style>
