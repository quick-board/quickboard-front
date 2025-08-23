<template>
  <TopBar class="border border-gray-200">
    <template #left>
      <div
        class="transition-colors duration-500 ease-in-out hover:bg-green-300"
        @click="goToBoardByBoardId"
      >
        게시판({{ currentBoardId }})
      </div>
    </template>
    <template #right>
      <button
        @click.prevent.stop="goToPostingPage"
        class="transition-colors duration-500 ease-in-out hover:bg-green-300"
      >
        글쓰기
      </button>
    </template>
  </TopBar>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import TopBar from '../common/TopBar.vue'
import { computed } from 'vue'

const router = useRouter()
const route = useRoute()

const currentBoardId = computed(() => route.params.boardId)

const goToPostingPage = () => router.push({ name: 'BoardPostsCreate', params: { currentBoardId } })
const goToBoardByBoardId = () => router.push({ name: 'BoardPosts', params: { currentBoardId } })
</script>

<style lang="scss" scoped></style>
