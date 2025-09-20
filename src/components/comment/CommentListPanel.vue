<template>
  <app-loading v-if="stateLoading" />
  <app-error v-else-if="stateError" :message="stateError" />
  <template v-else>
    <comment-input
      v-model:content="commentContent"
      v-model:guestPassword="commentGuestPassword"
      @submitted="commentSubmit"
      :is-member="isValidated"
    />
    <div>
      <app-list list-type="ol" :items="comments" class="p-3">
        <template #item="{ item: comment, index }">
          <comment-item :comment="comment" @clicked-like="(id) => clickedLikeHandle(id)" />
        </template>
      </app-list>
    </div>
  </template>
</template>

<script setup>
import useAxios from '@/composables/useAxios'
import AppLoading from '../common/AppLoading.vue'
import AppError from '../common/AppError.vue'
import CommentInput from './CommentInput.vue'
import { ref } from 'vue'
import AppList from '../common/AppList.vue'
import CommentItem from './CommentItem.vue'
import { useAccessStore } from '@/stores/access'
import { storeToRefs } from 'pinia'

const props = defineProps({
  postId: {
    type: [String, Number],
  },
})

const getComments = useAxios(
  { url: '/api/composition/posts/' + props.postId + '/comments', method: 'get' },
  { registerWatch: true, immediate: false },
)

const {
  body: { content: comments, page },
  stateLoading,
  stateError,
} = getComments

const { isValidated } = storeToRefs(useAccessStore())

const postComment = useAxios(
  { url: '/api/posts/' + props.postId + '/comments', method: 'post' },
  { registerWatch: false, immediate: false },
)

const commentContent = ref('')
const commentGuestPassword = ref('')
const commentSubmit = async () => {
  console.log('댓글 작성요청')

  const body = isValidated.value
    ? {
        content: commentContent.value,
      }
    : {
        content: commentContent.value,
        guestPassword: commentGuestPassword.value,
      }

  await postComment.execute(body)
  getComments.execute() //새로고침용
  commentContent.value = ''
  commentGuestPassword.value = ''
}

const clickedLikeHandle = (id) => {
  console.log('댓글 좋아요', id)
  const likeAxios = useAxios(
    { url: '/api/comments/' + id + '/likes', method: 'post' },
    {
      registerWatch: false,
      immediate: true,
      onSuccess: () => {
        getComments.execute() //새로고침
      },
    },
  )
}
</script>

<style lang="scss" scoped></style>
