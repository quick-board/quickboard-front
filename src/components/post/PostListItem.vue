<template>
  <div class="transition-colors duration-500 ease-in-out hover:bg-red-300">
    <RouterLink :to="arriveAt" class="flex">
      <div class="flex-6 justify-center items-center">
        <p>{{ viewingTitle }}</p>
      </div>
      <div class="flex-2 justify-center items-center">
        <p>{{ viewingNickname }}</p>
      </div>
      <Like class="flex-1" :likes="likes"></Like>
      <div class="flex-1 justify-center items-center">
        <p>{{ viewingDatetime }}</p>
      </div>
    </RouterLink>
  </div>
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
