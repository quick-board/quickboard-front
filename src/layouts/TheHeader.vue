<template>
  <header
    class="bg-white/90 sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-slate-200/80"
  >
    <nav
      class="mx-auto max-w-7xl flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-3"
      aria-label="Global"
    >
      <div class="flex-shrink-0">
        <RouterLink
          to="/"
          class="-m-1.5 p-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
          aria-label="홈으로 이동"
        >
          <Logo />
        </RouterLink>
      </div>

      <!--  비워둠  -->
      <div class="flex-1"></div>

      <div class="ml-auto">
        <ul class="flex items-center gap-4 sm:gap-6 text-[15px]">
          <li>
            <RouterLink
              to="/boards"
              class="rounded-md px-2 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 aria-[current=page]:text-slate-900 aria-[current=page]:font-semibold"
            >
              게시판
            </RouterLink>
          </li>

          <template v-if="isValidated">
            <li>
              <RouterLink
                to="/my-page"
                class="rounded-md px-2 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 aria-[current=page]:text-slate-900 aria-[current=page]:font-semibold"
              >
                my page
              </RouterLink>
            </li>
            <li class="hidden sm:block">
              <p class="px-2 py-1.5 text-slate-600">{{ details.nickname }}님</p>
            </li>
            <li>
              <button
                type="button"
                :disabled="!activeLogoutBtn"
                @click="handleLogout"
                class="rounded-md bg-white px-3 py-1.5 text-sm text-slate-700 shadow-sm transition-colors duration-200 hover:bg-green-300/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Logout
              </button>
            </li>
          </template>

          <template v-else>
            <li>
              <RouterLink
                to="/login"
                class="rounded-md px-2 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 aria-[current=page]:text-slate-900 aria-[current=page]:font-semibold"
              >
                Login
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/sign-up"
                class="rounded-md px-2 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 aria-[current=page]:text-slate-900 aria-[current=page]:font-semibold"
              >
                Sign up
              </RouterLink>
            </li>
          </template>
        </ul>
      </div>
    </nav>
  </header>
</template>

<script setup>
import Logo from '@/components/common/Logo.vue'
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
