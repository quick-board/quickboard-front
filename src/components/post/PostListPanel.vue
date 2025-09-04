<template>
  <div>
    <AppLoading v-if="stateLoading" />
    <AppError v-else-if="stateError" :message="stateError" />
    <div v-else>
      <AppList listType="ul" :items="content" class="divide-y divide-gray-200">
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
import { useRoute } from 'vue-router'

const route = useRoute()
const url = computed(() => '/api/composition/boards/' + route.params.boardId + '/posts')

const {
  body: { content, page },
  stateLoading,
  stateError,
} = useAxios({ url, method: 'get' }, { registerWatch: true, immediate: false })
</script>

<style lang="scss" scoped></style>
