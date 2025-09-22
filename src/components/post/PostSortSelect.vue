<template>
  <select
    v-model="model"
    aria-label="정렬 기준 선택"
    class="block w-36 sm:w-40 appearance-none rounded-lg border border-slate-300 bg-white/80 px-3 py-2 pr-9 text-sm text-slate-800 shadow-sm transition-colors duration-150 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 bg-no-repeat bg-[length:18px_18px] bg-[right_0.6rem_center] [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22none%22><path d=%22M6 8l4 4 4-4%22 stroke=%22%2394a3b8%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/></svg>')]"
    :class="model === null ? 'text-slate-400 dark:text-slate-500' : ''"
  >
    <option disabled :value="null">정렬</option>
    <option
      v-for="sort in sortList"
      :key="sort.id"
      :value="sort.value"
      class="text-slate-800 dark:text-slate-100"
    >
      {{ sort.display }}
    </option>
  </select>
</template>

<script setup>
const model = defineModel()

const sortList = [
  { id: 1, display: '내림차순', value: 'created-at,DESC' },
  { id: 2, display: '오름차순', value: 'created-at,ASC' },
  { id: 3, display: '인기순', value: 'likes,DESC' },
  { id: 4, display: '가나다순', value: 'title,ASC' },
]
</script>

<style lang="scss" scoped></style>
