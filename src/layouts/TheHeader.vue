<template>
  <header class="bg-white">
    <nav
      class="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
      aria-label="Global"
    >
      <div class="flex lg:flex-1">
        <RouterLink to="/" class="-m-1.5 p-1.5">
          <span class="sr-only">home</span>
          <img
            class="h-8 w-auto"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
            alt=""
          />
        </RouterLink>
      </div>
      <SearchBox class="flex-2 flex justify-center m-2" />
      <div class="flex-1 flex m-2 justify-center">
        <RouterLink to="/boards">
          <div>게시판</div>
        </RouterLink>
      </div>

      <div class="flex-1 flex justify-center m-2">
        <RouterLink :to="{ name: 'MyPage' }">
          <div>my page</div>
        </RouterLink>
      </div>

      <div class="flex-1 flex justify-center">
        <template v-if="isValidated">
          <ul class="flex space-x-3">
            <li>
              <p>{{ details.nickname }}님</p>
            </li>
            <li>
              <p>Logout</p>
            </li>
          </ul>
        </template>

        <template v-else>
          <ul class="flex">
            <li>
              <RouterLink to="/login">Login</RouterLink>
            </li>
          </ul>
        </template>
      </div>
    </nav>
  </header>
</template>

<script setup>
import SearchBox from '@/components/common/SearchBox.vue'
import { useAccessStore } from '@/stores/access'
import { storeToRefs } from 'pinia'

const store = useAccessStore()
const { isValidated, details } = storeToRefs(store)
</script>

<style lang="scss" scoped></style>
