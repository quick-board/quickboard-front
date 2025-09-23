<template>
  <TopBar>
    <!-- Left: 보드명 -->
    <template #left>
      <button
        type="button"
        @click="goToBoardByBoardId"
        class="group inline-flex max-w-full items-center gap-2 rounded-lg px-2 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-slate-200 dark:hover:bg-slate-700/60"
        aria-label="현재 게시판으로 이동"
      >
        <span
          class="inline-block size-1.5 rounded-full bg-emerald-500/70 group-hover:bg-emerald-500"
          aria-hidden="true"
        ></span>
        <span class="truncate font-medium">
          {{ displayBoardName }}
        </span>
      </button>
    </template>

    <!-- Right: 글쓰기 버튼 -->
    <template #right>
      <button
        @click.prevent.stop="goToPostingPage"
        class="inline-flex items-center gap-2 rounded-lg border border-emerald-600/20 bg-emerald-500 px-3 py-1.5 text-white shadow-sm transition-[transform,box-shadow] hover:bg-emerald-600 hover:shadow active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-emerald-400/20"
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

const displayBoardName = computed(() =>
  stateLoading.value || stateError.value ? '' : content.value.name + ' 게시판',
)
</script>

<style lang="scss" scoped></style>
