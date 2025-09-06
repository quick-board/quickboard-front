<template>
  <div class="flex">
    <button @click.prevent.stop="toggleBold" class="m-2">
      <b>Bold</b>
    </button>
    <button @click.prevent.stop="toggleItalic" class="m-2">
      <i>Italic</i>
    </button>
  </div>
</template>

<script setup>
const { editor } = defineProps({
  editor: {
    type: Object,
    required: true,
  },
})

const toggleBold = () => editor.chain().focus().toggleBold().run()
const toggleItalic = () => editor.chain().focus().toggleItalic().run()
</script>

<style lang="scss" scoped></style>
