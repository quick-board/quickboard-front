<template>
  <div>
    <AppLoading v-if="stateLoading" />
    <AppError v-else-if="stateError" :message="stateError" />
    <div v-else>
      <BoardSearchConditionPanel v-model:title="title" v-model:perPage="size" v-model:sort="sort" />

      <AppList listType="ul" :items="content" class="divide-y divide-gray-200">
        <template #item="{ item: post, index }">
          <PostListItem :post="post" />
        </template>
      </AppList>
      <div class="flex justify-center">
        <Paginator :total="totalPages" v-model:current="currentPage" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, toRefs } from 'vue'
import AppList from '@/components/common/AppList.vue'
import useAxios from '@/composables/useAxios'
import AppLoading from '@/components/common/AppLoading.vue'
import AppError from '@/components/common/AppError.vue'
import PostListItem from '@/components/post/PostListItem.vue'
import { useRoute } from 'vue-router'
import Paginator from '@/components/common/Paginator.vue'
import BoardSearchConditionPanel from '../board/BoardSearchConditionPanel.vue'

const route = useRoute()
const url = computed(() => '/api/composition/boards/' + route.params.boardId + '/posts')

const params = reactive({
  title: null,
  content: null,
  profileId: null,
  page: 0,
  size: null,
  sort: null,
})

const { body, stateLoading, stateError } = useAxios(
  { url, method: 'get', params: params },
  { registerWatch: true, immediate: false },
)
const { content, page } = body

const totalPages = computed(() => page?.value?.totalPages)
const { title, page: currentPage, size, sort } = toRefs(params)
</script>

<style lang="scss" scoped></style>
