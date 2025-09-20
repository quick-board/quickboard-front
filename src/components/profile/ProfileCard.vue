<template>
  <section class="max-w-2xl mx-auto">
    <div
      class="rounded-2xl border border-slate-200/70 bg-white/70 shadow-sm dark:bg-slate-900/40 dark:border-slate-800 backdrop-blur p-6"
    >
      <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">프로필</h2>

      <dl class="grid grid-cols-[8rem_1fr] gap-y-4">
        <dt class="text-sm text-slate-500 dark:text-slate-400">닉네임</dt>
        <dd class="text-base font-medium text-slate-900 dark:text-slate-100">
          {{ profile.nickname }}
        </dd>

        <dt class="text-sm text-slate-500 dark:text-slate-400">이름</dt>
        <dd class="text-base font-medium text-slate-900 dark:text-slate-100">
          {{ fullname }}
        </dd>

        <dt class="text-sm text-slate-500 dark:text-slate-400">성별</dt>
        <dd class="text-base font-medium text-slate-900 dark:text-slate-100">
          {{ profile.gender }}
        </dd>

        <dt class="text-sm text-slate-500 dark:text-slate-400">가입일</dt>
        <dd class="text-base font-medium text-slate-900 dark:text-slate-100">
          {{ formatCreatedAt }}
        </dd>
      </dl>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { formatInTimeZone } from 'date-fns-tz' // date-fns-tz 사용

const props = defineProps({
  profile: {
    type: Object,
    required: true,
  },
})

const fullname = computed(() => (props.profile.lastname ?? '') + (props.profile.firstname ?? ''))

// createdAt이 바뀔 수 있으면 computed로
const formatCreatedAt = computed(() => {
  const d = props.profile?.createdAt ? new Date(props.profile.createdAt) : null
  return d ? formatInTimeZone(d, 'Asia/Seoul', 'yyyy-MM-dd') : '-'
})
</script>
