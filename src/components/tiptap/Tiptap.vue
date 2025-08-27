<template>
  <div v-if="editor" class="min-h-dvh flex flex-col">
    <div class="flex flex-col space-y-2">
      <label for="title" class="text-sm font-medium text-gray-700"> 제목 </label>
      <input
        id="title"
        type="text"
        placeholder="제목을 입력하세요"
        class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        v-model="postTitle"
      />
    </div>
    <div class="flex-1 flex flex-col">
      <TiptapButtonGroup :editor="editor" />
      <editor-content :editor="editor" class="flex-1 flex" />
    </div>

    <div class="flex justify-end">
      <button
        @click.stop.prevent="cancelOnClick"
        class="bg-red-300 rounded m-2 hover:bg-red-600 transform transition-transform duration-200 hover:scale-105"
      >
        <p>취소</p>
      </button>
      <button
        @click.stop.prevent="sumbitOnClick"
        class="bg-blue-300 rounded m-2 hover:bg-blue-600 transform transition-transform duration-200 hover:scale-105"
      >
        <p>글 작성</p>
      </button>
    </div>
  </div>
  <AppLoading v-else-if="postAxios.stateLoading" />
  <AppError v-else :message="errorMessage"></AppError>
</template>

<script setup>
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import TiptapButtonGroup from './TiptapButtonGroup.vue'
import AppLoading from '../common/AppLoading.vue'
import FileHandler from '@tiptap/extension-file-handler'
import Image from '@tiptap/extension-image'
import { useRoute, useRouter } from 'vue-router'
import useAxios from '@/composables/useAxios'
import { computed, ref } from 'vue'
import AppError from '../common/AppError.vue'

const router = useRouter()
const route = useRoute()

const boardId = computed(() => route.params.boardId)
const postAxios = useAxios(
  { url: '/api/boards/' + boardId.value + '/posts', method: 'post' },
  { registerWatch: false, immediate: false },
)

const errorMessage = computed(() => {
  if (postAxios.stateError) {
    return postAxios.stateError
  }
  return '에러 ??'
})
const postTitle = ref('')

const editor = useEditor({
  content: "<p>I'm running Tiptap with Vue.js. 🎉</p>",
  editorProps: {
    attributes: {
      class: 'flex-1',
    },
  },
  extensions: [
    StarterKit,
    Image,
    FileHandler.configure({
      allowedMimeTypes: ['image/png', 'image/jpeg', 'image/gif', 'image/webp'],
      onDrop: (currentEditor, files, pos) => tempFileUpload(currentEditor, files, pos),
    }),
  ],
  autofocus: true,
})

const tempFileUpload = (editor, files, pos) => {
  files.forEach((file) => {
    const tempUrl = URL.createObjectURL(file)
    editor
      .chain()
      .insertContentAt(pos, {
        type: 'image',
        attrs: {
          src: tempUrl,
          alt: '~이거 이미지임~',
        },
      })
      .focus()
      .run()
  })
}

const cancelOnClick = () => router.push({ name: 'BoardPosts', params: { boardId: boardId.value } })

const sumbitOnClick = () => {
  if (confirm('정말 작성하시겠습니까?')) {
    submitEditorContent()
    //todo 라우팅
  } else {
    console.log('작성취소됨')
  }
}

const submitEditorContent = () => {
  console.log('content = ', editor.value.getJSON())
  const blobImages = editor.value
    .$nodes('image')
    .filter((node) => node.attributes.src.startsWith('blob:'))
  replaceAllTempImageSrc(blobImages).then(() => {
    console.log('replaced content = ', editor.value.getJSON())
    postAxios.execute({
      authorCredential: {
        profileId: null, //todo post서비스 구조 개선
        guestPassword: 'qwer1234',
      },
      postCreate: {
        title: postTitle.value,
        content: JSON.stringify(editor.value.getJSON()),
      },
    })
  })
}

const replaceAllTempImageSrc = (nodes) => {
  return Promise.all(nodes.map((node) => replaceTempImageSrc(node)))
}

const replaceTempImageSrc = (node) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve('http://replaced/x')
    }, 3000)
  }).then((realUrl) => {
    node.setAttribute({ src: realUrl })
  })
</script>
