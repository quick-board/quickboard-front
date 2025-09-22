<template>
  <div
    class="rounded-xl border border-slate-200/70 bg-white/70 p-3 sm:p-4 shadow-sm dark:border-slate-700/60 dark:bg-slate-800/60"
  >
    <div class="grid grid-cols-12 items-center gap-2 sm:gap-3">
      <AppSearch v-model="title" class="col-span-12 md:col-span-6 lg:col-span-7" />

      <PostPerPageSelect v-model="perPage" class="col-span-6 sm:col-span-3 md:col-span-2 h-10" />
      <PostSortSelect v-model="sort" class="col-span-6 sm:col-span-3 md:col-span-3 h-10" />
    </div>
  </div>
</template>

<script setup>
import AppSearch from '@/components/common/AppSearch.vue'
import PostPerPageSelect from '@/components/post/PostPerPageSelect.vue'
import PostSortSelect from '@/components/post/PostSortSelect.vue'

const title = defineModel('title')
const perPage = defineModel('perPage')
const sort = defineModel('sort')
</script>

<style lang="scss" scoped></style>
