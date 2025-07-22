<template>
  <div class="flex items-center gap-2">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke-width="1.5"
      stroke="currentColor"
      class="size-6"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
      />
    </svg>

    <div class="flex flex-col items-start w-full max-w-md">
      <label for="search-input" class="sr-only">검색어 입력</label>
      <input
        id="search-input"
        v-model="keyword"
        @keyup.enter="searchKeyword"
        type="text"
        class="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="Search..."
      />
      <p v-if="warningMessage" class="text-sm text-red-500 mt-1">
        {{ warningMessage }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const keyword = ref('')
const warningMessage = ref('')

const searchKeyword = () => {
  if (!keyword.value?.trim()) {
    warningMessage.value = '검색어를 입력하세요'

    setTimeout(() => {
      warningMessage.value = ''
    }, 500)

    return
  }

  console.log(keyword.value) //test
}
</script>

<style lang="scss" scoped></style>
