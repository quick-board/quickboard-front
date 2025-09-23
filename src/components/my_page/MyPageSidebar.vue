<template>
  <aside
    class="rounded-xl border border-slate-200/70 bg-white/70 p-2.5 shadow-sm dark:border-slate-700/60 dark:bg-slate-800/60"
  >
    <h2 class="mb-2.5 px-2 text-sm font-semibold tracking-wide text-slate-700 dark:text-slate-200">
      마이페이지
    </h2>

    <Sidebar
      listType="ul"
      :sidebarItems="menus"
      class="[&>ul]:my-0 [&>ul]:space-y-0.5 sm:[&>ul]:space-y-1"
    >
      <template #sidebarItem="{ item }">
        <MyPageSidebarItem :menu="item" />
      </template>
    </Sidebar>
  </aside>
</template>

<script setup>
import Sidebar from '../common/Sidebar.vue'
import MyPageSidebarItem from './MyPageSidebarItem.vue'

const menus = [
  { name: '내 프로필', path: '/my-page' },
  { name: '메뉴1', path: '/my-page#' },
  { name: '메뉴2', path: '/my-page#' },
]
</script>

<style lang="scss" scoped></style>
