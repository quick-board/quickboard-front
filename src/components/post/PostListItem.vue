<template>
  <RouterLink :to="arriveAt" class="group block" :aria-label="`게시글 보기: ${viewingTitle}`">
    <div
      class="grid grid-cols-12 items-center gap-2 rounded-xl border border-slate-200/70 bg-white/60 px-4 py-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md group-hover:bg-slate-50 focus-visible:outline-none group-focus-visible:ring-2 group-focus-visible:ring-blue-500 dark:border-slate-700/60 dark:bg-slate-800/50 dark:group-hover:bg-slate-800"
    >
      <!-- 제목 -->
      <p
        class="col-span-12 sm:col-span-6 truncate font-medium text-slate-900 group-hover:text-slate-950 dark:text-slate-100"
      >
        {{ viewingTitle }}
      </p>

      <!-- 닉네임 -->
      <p class="col-span-6 sm:col-span-2 truncate text-sm text-slate-600 dark:text-slate-400">
        {{ viewingNickname }}
      </p>

      <!-- 좋아요 -->
      <Like
        class="col-span-3 sm:col-span-1 justify-self-start sm:justify-self-center"
        :likes="likes"
      />

      <!-- 작성일시 -->
      <p
        class="col-span-6 sm:col-span-3 justify-self-end text-right text-sm tabular-nums text-slate-500 dark:text-slate-400"
      >
        {{ viewingDatetime }}
      </p>
    </div>
  </RouterLink>
</template>

<script setup>
import useTruncate from '@/composables/useTruncate'
import { computed } from 'vue'
import Like from '../common/Like.vue'
import formatDisplayDatetime from '@/composables/formatDisplayDatetime'

const props = defineProps({
  post: {
    type: Object,
    required: true,
    validator: (v) => v && Object.hasOwn(v, 'id'),
  },
})

const {
  post: { id, profileNickname: nickname, title, likes, createdAt },
} = props

const arriveAt = { name: 'BoardPostDisplay', params: { postId: id } }

const viewingTitle = computed(() => useTruncate(title, 20))
const viewingNickname = computed(() => (nickname ? useTruncate(nickname, 10) : '익명'))
const viewingDatetime = computed(() => formatDisplayDatetime(createdAt, 'Asia/Seoul'))
</script>

<style lang="scss" scoped></style>
