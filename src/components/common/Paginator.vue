<template>
  <ol class="flex gap-1">
    <li v-for="i in total" :key="i">
      <button
        type="button"
        class="h-9 w-9 rounded-md border text-sm transition-colors"
        :class="
          i === currentPlusOne
            ? 'bg-blue-600 text-white border-blue-600'
            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
        "
        :aria-current="i === currentPlusOne ? 'page' : undefined"
        @click="currentPlusOne = i"
        :aria-label="`페이지 ${i}`"
      >
        {{ i }}
      </button>
    </li>
  </ol>
</template>

<script setup>
import { computed } from 'vue'

defineProps({
  total: { type: Number, default: 1 },
})

const current = defineModel('current', { default: 0 })

// UI는 1-based로 표기/클릭
const currentPlusOne = computed({
  get: () => current.value + 1,
  set: (n) => {
    current.value = Number(n) - 1
  },
})
</script>
