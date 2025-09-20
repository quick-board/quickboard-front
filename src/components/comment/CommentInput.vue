<template>
  <article class="flex flex-col">
    <header class="flex-1 flex p-3">
      <input
        v-if="!isMember"
        class="border"
        type="password"
        id="guestInput"
        placeholder="댓글 비밀번호"
        v-model="guestPassword"
      />
    </header>
    <div class="flex-6 flex min-h-30 p-3">
      <input class="border flex-1" type="text" placeholder="내용을 입력하세요" v-model="content" />
    </div>
    <footer class="flex-1 flex justify-center">
      <button
        @click.stop.prevent="$emit('submitted')"
        class="border transition-colors duration-500 ease-in-out hover:bg-green-300"
      >
        <p>제출</p>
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

const emits = defineEmits(['submitted'])
</script>

<style lang="scss" scoped></style>
