<template>
  <AppLoading v-if="postLoading" />
  <AppError v-else-if="postError" />

  <article v-else-if="post" class="rounded-xl bg-white/90 shadow-sm dark:bg-slate-800/70">
    <header class="px-4 py-3 sm:px-5 sm:py-4">
      <h1 class="truncate text-lg font-semibold text-slate-900 dark:text-slate-100">
        {{ post.title }}
      </h1>
      <div
        class="mt-2 flex items-center justify-end gap-3 text-sm text-slate-600 dark:text-slate-400"
      >
        <SimpleProfile class="ml-3" :profile-id="post.profileId" :nickname="post.nickname" />
        <p>게시일: {{ wrappedCreatedAt }}</p>
      </div>
    </header>

    <div v-if="editor" class="px-4 py-4 sm:px-5 sm:py-5">
      <editor-content :editor="editor" class="min-h-[120px]" />
    </div>

    <footer class="px-4 py-3 sm:px-5 sm:py-4 flex justify-center">
      <LikeButton
        :is-active="likeActivation"
        :like-count="post.likes"
        @clicked="clickOnLikeButton"
      />
    </footer>
  </article>

  <div
    v-else
    class="rounded-lg bg-white/80 p-4 text-center text-slate-600 dark:bg-slate-800/60 dark:text-slate-300"
  >
    <p>포스트가 없습니다</p>
  </div>
</template>

<script setup>
import AppError from '@/components/common/AppError.vue'
import AppLoading from '@/components/common/AppLoading.vue'
import LikeButton from '@/components/common/LikeButton.vue'
import SimpleProfile from '@/components/profile/SimpleProfile.vue'
import formatDisplayDatetime from '@/composables/formatDisplayDatetime'
import useAxios from '@/composables/useAxios'
import Image from '@tiptap/extension-image'
import StarterKit from '@tiptap/starter-kit'
import { EditorContent, useEditor } from '@tiptap/vue-3'
import { parseISO } from 'date-fns'
import { computed } from 'vue'

const props = defineProps({ postId: { type: [String, Number] } })

const editor = useEditor({
  editorProps: {
    attributes: {
      class: 'flex-1 rounded-lg p-3',
    },
  },
  editable: false,
  extensions: [StarterKit, Image],
})

const onSuccess = (resposne) => {
  const content = JSON.parse(resposne?.data?.content)
  editor.value.commands.setContent(content)
}

const {
  body: { content: post },
  postLoading,
  postError,
  execute,
} = useAxios(
  { url: `/api/posts/${props.postId}`, method: 'get' },
  { immediate: false, registerWatch: true, onSuccess },
)

const wrappedCreatedAt = computed(() => {
  if (!post?.value?.createdAt) return '날짜 출력중...'
  const utc = parseISO(post.value.createdAt)
  return formatDisplayDatetime(utc, 'Asia/Seoul')
})

const likeActivation = computed(() => false)

const likeAxios = useAxios(
  { url: '/api/posts/' + props.postId + '/likes', method: 'post' },
  { registerWatch: false, immediate: false },
)

const clickOnLikeButton = () => {
  likeAxios.execute()
  execute()
}
</script>

<style lang="scss" scoped></style>
