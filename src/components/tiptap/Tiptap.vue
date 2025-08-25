<template>
  <div v-if="editor">
    <TiptapButtonGroup :editor="editor" />
    <editor-content :editor="editor" />
  </div>
  <AppLoading v-else />
</template>

<script setup>
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import TiptapButtonGroup from './TiptapButtonGroup.vue'
import AppLoading from '../common/AppLoading.vue'
import FileHandler from '@tiptap/extension-file-handler'
import Image from '@tiptap/extension-image'

const editor = useEditor({
  content: "<p>I'm running Tiptap with Vue.js. 🎉</p>",
  extensions: [
    StarterKit,
    Image,
    FileHandler.configure({
      allowedMimeTypes: ['image/png', 'image/jpeg', 'image/gif', 'image/webp'],
      onDrop: (currentEditor, files, pos) => {
        files.forEach((file) => {
          const fileReader = new FileReader()
          fileReader.readAsDataURL(file)
          fileReader.onload = () => {
            currentEditor
              .chain()
              .insertContentAt(currentEditor.state.selection.anchor, {
                type: 'image',
                attrs: {
                  src: fileReader.result,
                },
              })
              .focus()
              .run()
          }
        })
      },
    }),
  ],
  autofocus: true,
})
</script>
