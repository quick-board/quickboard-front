<template>
  <div>
    <Sidebar listType="ul" :sidebarItems="menus">
      <template #sidebarItem="{ item, index }">
        <MyPageSidebarItem :menu="item"></MyPageSidebarItem>
      </template>
    </Sidebar>
  </div>
</template>

<script setup>
import Sidebar from '../common/Sidebar.vue'
import MyPageSidebarItem from './MyPageSidebarItem.vue'

const menus = [
  { name: '메뉴1', routeName: '#' },
  { name: '메뉴2', routeName: '#' },
  { name: '메뉴3', routeName: '#' },
]
</script>

<style lang="scss" scoped></style>
