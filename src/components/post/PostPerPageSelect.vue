<template>
  <select
    v-model="model"
    aria-label="페이지당 개수"
    class="block w-28 sm:w-32 appearance-none rounded-lg border border-slate-300 bg-white/80 px-3 py-2 pr-9 text-sm text-slate-800 shadow-sm transition-colors duration-150 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 bg-[length:18px_18px] bg-no-repeat bg-[right_0.6rem_center] [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22none%22><path d=%22M6 8l4 4 4-4%22 stroke=%22%2394a3b8%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/></svg>')]"
    :class="[model === null ? 'text-slate-400 dark:text-slate-500' : '']"
  >
    <option disabled :value="null">선택</option>
    <option v-for="(perPage, index) in perPageList" :value="perPage" :key="index">
      {{ perPage }}
    </option>
  </select>
</template>

<script setup>
const perPageList = [2, 5, 10, 20, 50]
const model = defineModel()
</script>

<style lang="scss" scoped></style>
