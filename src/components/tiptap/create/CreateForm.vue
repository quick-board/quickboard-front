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

    <div class="grid grid-cols-2 items-center">
      <div v-if="!isValidated" class="justify-self-start flex">
        <label for="guestPassword">
          비밀번호
        </label>
        <input id="guestPassword" class="border" v-model="guestPassword" type="password">
      </input>
      </div>

      <div class="justify-self-end flex">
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
  </div>
  <AppLoading v-else-if="postAxios.stateLoading" />
  <AppError v-else :message="errorMessage"></AppError>
</template>

<script setup>
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import TiptapButtonGroup from './CreateFormButton.vue'
import AppLoading from '@/components/common/AppLoading.vue'
import FileHandler from '@tiptap/extension-file-handler'
import Image from '@tiptap/extension-image'
import { useRoute, useRouter } from 'vue-router'
import useAxios from '@/composables/useAxios'
import { computed, ref } from 'vue'
import AppError from '@/components/common/AppError.vue'
import { useAccessStore } from '@/stores/access'
import { storeToRefs } from 'pinia'

const router = useRouter()
const route = useRoute()

const {isValidated} = storeToRefs(useAccessStore())
const boardPath = computed(() => '/boards/' + boardId.value + '/posts')

const routeOnPostPage = (response) => {
  console.log('postId=' + response.data)
  router.push(boardPath.value)
}

const boardId = computed(() => route.params.boardId)
const postAxios = useAxios(
  { url: '/api/boards/' + boardId.value + '/posts', method: 'post' },
  { registerWatch: false, immediate: false, onSuccess: routeOnPostPage },
)

const guestPassword = ref("");

const fileMap = new Map()
const hasNoTitle = computed(() => {
  if(postTitle.value && postTitle.value.trim() !== ''){
    return false
  }
  return '제목 없음';
})
const hasNoPassword = computed(() => {
  if(guestPassword.value && guestPassword.value.trim() !== ''){
    return false;
  }
  return '비밀번호 없음';
});
const formRequirements = [hasNoTitle];

if(!isValidated.value){
  formRequirements.push(hasNoPassword)
}

const reasonForReject = computed(() => {
  let reason = null;
  formRequirements.forEach(r => {
    if(r.value){
      reason = r.value
    }
  })
  return reason;
})

const errorMessage = computed(() => {
  if (postAxios.stateError) {
    return postAxios.stateError
  }
  return '에러 ??'
})
const postTitle = ref('')

const editor = useEditor({
  editorProps: {
    attributes: {
      class: 'flex-1 border',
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
    fileMap.set(tempUrl, file)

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
    if(reasonForReject.value){
      alert(reasonForReject.value);
      return
    }
    submitEditorContent()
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

    const body = isValidated.value ?
    {
      title: postTitle.value,
      content: JSON.stringify(editor.value.getJSON()),
    } :
    {
      title: postTitle.value,
      content: JSON.stringify(editor.value.getJSON()),
      guestPassword: guestPassword.value
    }

    postAxios.execute(body)
  })
}

const replaceAllTempImageSrc = (nodes) => {
  return Promise.all(nodes.map((node) => replaceTempImageSrc(node)))
}

const replaceTempImageSrc = async (node) =>
 {
    const key = node.attributes.src;
    console.log("src=",key);
    const file = fileMap.get(key);
    if(!file){
      throw new Error("file not found");
    }

    const formData = new FormData();
    formData.append('image', file);
    const imageAxios = useAxios(
      {
        url: "/api/images",
        method: 'post',
        headers: {'Content-Type': 'multipart/form-data'},
      },
      {registerWatch: false, immediate: false}
    )

    await imageAxios.execute(formData)
    const imageId = imageAxios.body.content.value.savedImages[0];

    console.log("imageId", imageId)
    node.setAttribute({ src: import.meta.env.VITE_API_BASE_URL + 'api/images/' + imageId })

    //blob url 리보크
    URL.revokeObjectURL(key);
  };
</script>
