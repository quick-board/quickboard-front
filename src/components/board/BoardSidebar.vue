<template>
  <AppLoading v-if="stateLoading" />
  <AppError v-else-if="stateError" :message="stateError.message" />

  <aside
    v-else
    class="rounded-xl border border-slate-200/70 bg-white/70 p-2.5 shadow-sm dark:border-slate-700/60 dark:bg-slate-800/60 sticky top-4 max-h-[calc(100vh-2rem)] overflow-auto"
  >
    <h2 class="mb-2.5 px-2 text-sm font-semibold tracking-wide text-slate-700 dark:text-slate-200">
      게시판
    </h2>

    <div class="divide-y divide-slate-200 dark:divide-slate-700/60">
      <Sidebar
        listType="ul"
        :sidebarItems="content"
        class="[&>ul]:my-0 [&>ul]:space-y-0.5 sm:[&>ul]:space-y-1"
      >
        <template #sidebarItem="{ item, index }">
          <BoardSidebarItem :board="item" />
        </template>
      </Sidebar>
    </div>
  </aside>
</template>

<script setup>
import useAxios from '@/composables/useAxios'
import Sidebar from '../common/Sidebar.vue'
import BoardSidebarItem from './BoardSidebarItem.vue'
import AppLoading from '../common/AppLoading.vue'
import AppError from '../common/AppError.vue'

const {
  body: { content },
  stateLoading,
  stateError,
} = useAxios({ url: '/api/boards', method: 'get' }, { immediate: true })
</script>

<style lang="scss" scoped></style>
