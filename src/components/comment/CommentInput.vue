<template>
  <article
    class="rounded-xl border border-slate-200/70 bg-white/80 p-3 shadow-sm dark:border-slate-700/60 dark:bg-slate-800/60"
  >
    <!-- 상단: 게스트 비번 (회원이 아니면 노출) -->
    <header class="mb-2">
      <label v-if="!isMember" for="guestInput" class="sr-only">댓글 비밀번호</label>
      <input
        v-if="!isMember"
        id="guestInput"
        type="password"
        v-model="guestPassword"
        placeholder="댓글 비밀번호"
        class="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
      />
    </header>

    <!-- 본문: 내용 입력 -->
    <div class="mb-3">
      <label for="commentContent" class="sr-only">댓글 내용</label>
      <input
        id="commentContent"
        type="text"
        v-model="content"
        placeholder="내용을 입력하세요"
        class="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
      />
    </div>

    <!-- 하단: 제출 버튼 -->
    <footer class="flex justify-end">
      <button
        @click.stop.prevent="$emit('submitted')"
        type="button"
        class="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition-[transform,box-shadow,background-color] duration-150 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 hover:shadow active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-emerald-600"
      >
        제출
      </button>
    </footer>
  </article>
</template>

<script setup>
const content = defineModel('content')
const guestPassword = defineModel('guestPassword')

const props = defineProps({
  isMember: Boolean,
})

defineEmits(['submitted'])
</script>

<style lang="scss" scoped></style>
