<template>
  <div class="transition-colors duration-500 ease-in-out hover:bg-red-300">
    <RouterLink to="#" class="flex">
      <div class="flex-6 justify-center items-center">
        <p>{{ viewingTitle }}</p>
      </div>
      <div class="flex-2 justify-center items-center">
        <p>{{ viewingNickname }}</p>
      </div>
      <div class="flex-1 flex justify-center items-center">
        <p class="flex-1">좋아요</p>
        <p class="flex-1">{{ likes }}</p>
      </div>
      <div class="flex-1 justify-center items-center">
        <p>{{ createdAt }}</p>
      </div>
    </RouterLink>
  </div>
</template>

<script setup>
import useTruncate from '@/composables/useTruncate'
import { computed } from 'vue'

const props = defineProps({
  post: {
    type: Object,
    required: true,
    validator: (v) => v && Object.hasOwn(v, 'id'),
  },
})

const {
  post: { profileNickname: nickname, title, likes, createdAt },
} = props

const viewingTitle = computed(() => useTruncate(title, 20))
const viewingNickname = computed(() => (nickname ? useTruncate(nickname, 10) : '익명'))
</script>

<style lang="scss" scoped></style>
