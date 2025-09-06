<template>
  <article class="border p-3">
    <header>
      <simple-profile :profile-id="comment.profileId" :nickname="comment.nickname" />
    </header>
    <div>
      <p>{{ comment.content }}</p>
    </div>
    <footer>
      <like-button
        :like-count="comment.likes"
        :is-active="likeActivation"
        @clicked="$emit('clicked-like', comment.id)"
      />
    </footer>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import LikeButton from '../common/LikeButton.vue'
import SimpleProfile from '../profile/SimpleProfile.vue'

const props = defineProps({
  comment: {
    type: Object,
    required: true,
  },
})
const emits = defineEmits(['clicked-like'])

const likeActivation = computed(() => {
  //todo 좋아요 활성화 조건 체크 고민
  return false
})
</script>

<style lang="scss" scoped></style>
