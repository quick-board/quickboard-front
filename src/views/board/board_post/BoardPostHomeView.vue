<template>
  <div>
    <PostListPanel :boardId="route.params.boardId"></PostListPanel>
  </div>
</template>

<script setup>
import PostListPanel from '@/components/post/PostListPanel.vue'
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<style lang="scss" scoped></style>
