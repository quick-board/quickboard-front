<template>
  <AppLoading v-if="postLoading" />
  <AppError v-else-if="postError" />
  <article v-else-if="post">
    <header class="border">
      <h1>{{ post.title }}</h1>
      <div class="flex justify-end">
        <SimpleProfile class="m-4" :profile-id="post.profileId" :nickname="post.nickname" />
        <p class="m-4">게시일:{{ wrappedCreatedAt }}</p>
      </div>
    </header>
    <div v-if="editor">
      <editor-content :editor="editor" />
    </div>
    <footer class="flex justify-center">
      <LikeButton
        :is-active="likeActivation"
        :like-count="post.likes"
        @clicked="clickOnLikeButton"
      />
    </footer>
  </article>
  <div v-else>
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

const props = defineProps({
  postId: {
    type: [String, Number],
  },
})

const editor = useEditor({
  editorProps: {
    attributes: {
      class: 'flex-1 border',
    },
  },
  editable: false,
  extensions: [StarterKit, Image],
})

const onSuccess = (resposne) => {
  const content = JSON.parse(resposne?.data?.content)
  console.log('content=', content)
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
  if (!post?.value?.createdAt) {
    return '날짜 출력중...'
  }

  const utc = parseISO(post.value.createdAt)
  const temp = formatDisplayDatetime(utc, 'Asia/Seoul')
  return temp
})

const likeActivation = computed(() => {
  //todo 대충 조건 넣기
  return false
})

const likeAxios = useAxios(
  { url: '/api/posts/' + props.postId + '/likes', method: 'post' },
  { registerWatch: false, immediate: false },
)

const clickOnLikeButton = () => {
  console.log('좋아요 누름')
  likeAxios.execute()
  execute()
}
</script>

<style lang="scss" scoped></style>
