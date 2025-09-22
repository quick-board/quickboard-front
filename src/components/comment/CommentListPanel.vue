<template>
  <app-loading v-if="stateLoading" />
  <app-error v-else-if="stateError" :message="stateError" />

  <template v-else>
    <comment-input
      v-model:content="commentContent"
      v-model:guestPassword="commentGuestPassword"
      @submitted="commentSubmit"
      :is-member="isValidated"
      class="mb-3 rounded-xl border border-slate-200/70 bg-white/70 p-3 shadow-sm sm:mb-4 sm:p-4 dark:border-slate-700/60 dark:bg-slate-800/60"
    />

    <div
      class="rounded-xl border border-slate-200/70 bg-white/70 shadow-sm dark:border-slate-700/60 dark:bg-slate-800/60"
    >
      <app-list
        list-type="ol"
        :items="comments"
        class="divide-y divide-slate-200 [&>li]:px-3 [&>li]:py-2 sm:[&>li]:px-4 sm:[&>li]:py-2.5 dark:divide-slate-700/60"
      >
        <template #item="{ item: comment, index }">
          <comment-item :comment="comment" @clicked-like="(id) => clickedLikeHandle(id)" />
        </template>
      </app-list>
    </div>

    <div class="mt-2 flex justify-center sm:mt-3">
      <Paginator
        v-model:current="currentPage"
        :total="totalPages"
        class="inline-flex rounded-lg border border-slate-200/70 bg-white/70 px-1.5 py-0.5 shadow-sm dark:border-slate-700/60 dark:bg-slate-800/60"
      />
    </div>
  </template>
</template>

<script setup>
import useAxios from '@/composables/useAxios'
import AppLoading from '../common/AppLoading.vue'
import AppError from '../common/AppError.vue'
import CommentInput from './CommentInput.vue'
import { computed, reactive, ref, toRefs } from 'vue'
import AppList from '../common/AppList.vue'
import CommentItem from './CommentItem.vue'
import { useAccessStore } from '@/stores/access'
import { storeToRefs } from 'pinia'
import Paginator from '@/components/common/Paginator.vue'

const props = defineProps({
  postId: {
    type: [String, Number],
  },
})

const params = reactive({
  page: null,
  size: 10,
})
const { page: currentPage } = toRefs(params)

const getComments = useAxios(
  { url: '/api/composition/posts/' + props.postId + '/comments', method: 'get', params: params },
  { registerWatch: true, immediate: false },
)

const {
  body: { content: comments, page },
  stateLoading,
  stateError,
} = getComments

const totalPages = computed(() => page?.value?.totalPages)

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
