<template>
  <app-loading v-if="stateLoading" />
  <app-error v-else-if="stateError" :message="stateError.name" />
  <div v-else>hello</div>
</template>

<script setup>
import AppError from '@/components/common/AppError.vue'
import AppLoading from '@/components/common/AppLoading.vue'
import useAxios from '@/composables/useAxios'

const { data, stateLoading, stateError } = useAxios(
  { url: '/api/posts', method: 'get' },
  { registerWatch: true },
)
</script>

<style lang="scss" scoped></style>
