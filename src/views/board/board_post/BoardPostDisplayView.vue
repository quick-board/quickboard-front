<template>
  <div>
    <div>
      <DisplayForm :post-id="props.postId" class="p-3" />
    </div>
    <div>
      <CommentListPanel :post-id="props.postId" />
    </div>
  </div>
</template>

<script setup>
import CommentListPanel from '@/components/comment/CommentListPanel.vue'
import DisplayForm from '@/components/tiptap/display/DisplayForm.vue'

const props = defineProps({
  postId: {
    type: [String, Number],
  },
})
</script>

<style lang="scss" scoped></style>
