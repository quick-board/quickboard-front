<template>
  <TopBar class="border border-gray-200">
    <template #left>
      <div
        class="transition-colors duration-500 ease-in-out hover:bg-green-300"
        @click="goToBoardByBoardId"
      >
        <AppLoading v-if="stateLoading" />
        <AppError v-else-if="stateError" :message="stateError" />
        <div v-else>
          <p>{{ displayBoardName }}</p>
        </div>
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
import useAxios from '@/composables/useAxios'
import AppError from '../common/AppError.vue'
import AppLoading from '../common/AppLoading.vue'

const router = useRouter()
const route = useRoute()

const currentBoardId = computed(() => route.params.boardId)

const goToPostingPage = () => router.push({ name: 'BoardPostsCreate', params: { currentBoardId } })
const goToBoardByBoardId = () => router.push({ name: 'BoardPosts', params: { currentBoardId } })

const fullPath = computed(() => '/api/boards/' + currentBoardId.value)

const {
  body: { content },
  stateLoading,
  stateError,
} = useAxios({ url: fullPath, method: 'get' }, { registerWatch: true, immediate: false })

const displayBoardName = computed(() => content.value.name + '게시판')
</script>

<style lang="scss" scoped></style>
