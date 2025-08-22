<template>
  <div>
    <AppLoading v-if="stateLoading" />
    <AppError v-else-if="stateError" :message="stateError" />
    <div v-else>
      <AppList listType="ul" :items="posts.value" class="divide-y divide-gray-200">
        <template #item="{ item: post, index }">
          <PostListItem :post="post" />
        </template>
      </AppList>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import AppList from '../common/AppList.vue'
import useAxios from '@/composables/useAxios'
import AppLoading from '../common/AppLoading.vue'
import AppError from '../common/AppError.vue'
import PostListItem from './PostListItem.vue'

const props = defineProps({
  boardId: {
    required: true,
  },
})
const url = computed(() => '/api/composition/boards/' + props.boardId + '/posts')

const {
  body: { content, page },
  stateLoading,
  stateError,
} = useAxios({ url, method: 'get' }, { registerWatch: true, immediate: false })

const posts = computed(() => (content ? content : []))
</script>

<style lang="scss" scoped></style>
