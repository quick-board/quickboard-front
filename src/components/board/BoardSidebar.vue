<template>
  <AppLoading v-if="stateLoading" />
  <AppError v-else-if="stateError" :message="stateError.message" />
  <div v-else>
    <Sidebar listType="ul" :sidebarItems="content">
      <template #sidebarItem="{ item, index }">
        <BoardSidebarItem :board="item"></BoardSidebarItem>
      </template>
    </Sidebar>
  </div>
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
