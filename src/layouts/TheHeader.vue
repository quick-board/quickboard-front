<template>
  <header class="bg-white">
    <nav class="mx-auto flex max-w-7xl items-center justify-between p-3" aria-label="Global">
      <div class="flex">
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

      <div class="flex-1 flex justify-center">
        <ul class="flex space-x-5">
          <li>
            <RouterLink to="/boards">
              <div>게시판</div>
            </RouterLink>
          </li>

          <template v-if="isValidated">
            <li>
              <RouterLink :to="{ name: 'MyPage' }">
                <div>my page</div>
              </RouterLink>
            </li>
            <li>
              <p>{{ details.nickname }}님</p>
            </li>
            <li>
              <button
                type="button"
                :disabled="!activeLogoutBtn"
                @click="handleLogout"
                class="border rounded-md transition-colors duration-500 ease-in-out hover:bg-green-300"
              >
                <p class="p-1">Logout</p>
              </button>
            </li>
          </template>

          <template v-else>
            <li>
              <RouterLink to="/login">
                <p>Login</p>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/sign-up">
                <p>Sign up</p>
              </RouterLink>
            </li>
          </template>
        </ul>
      </div>
    </nav>
  </header>
</template>

<script setup>
import SearchBox from '@/components/common/SearchBox.vue'
import useLogout from '@/composables/useLogout'
import { useAccessStore } from '@/stores/access'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

const store = useAccessStore()
const { isValidated, details } = storeToRefs(store)

const activeLogoutBtn = ref(true)
const handleLogout = () => {
  activeLogoutBtn.value = false
  useLogout()
  activeLogoutBtn.value = true
}
</script>

<style lang="scss" scoped></style>
