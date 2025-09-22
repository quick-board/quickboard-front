<template>
  <div class="flex items-stretch gap-2">
    <label class="sr-only" :for="id">검색</label>
    <input
      :id="id"
      type="search"
      class="h-10 w-72 rounded-md border border-slate-300 px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 placeholder:text-slate-400"
      v-model="model"
      placeholder="search..."
      autocomplete="off"
      spellcheck="false"
    />
  </div>
</template>

<script setup>
const model = defineModel()
const id = crypto.randomUUID()
</script>

<style lang="scss" scoped></style>
