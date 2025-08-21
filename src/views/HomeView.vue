<template>
  <app-loading v-if="stateLoading" />
  <app-error v-else-if="stateError" :message="stateError.name" />
  <div v-else>hello</div>
  <input type="text" v-model="boardId" />
  <div>{{ data }}</div>
</template>

<script setup>
import AppError from '@/components/common/AppError.vue'
import AppLoading from '@/components/common/AppLoading.vue'
import useAxios from '@/composables/useAxios'
import { computed, ref } from 'vue'

const boardId = ref(1)
const requestParam = ref({
  title: null,
  content: null,
  profileId: null,
  page: 0,
  size: 20,
  sort: null,
})

const computedUrl = computed(() => '/api/composition/boards/' + boardId.value + '/posts')

const { data, stateLoading, stateError } = useAxios(
  {
    url: computedUrl,
    method: 'get',
    params: requestParam,
  },
  { registerWatch: true },
)
</script>

<style lang="scss" scoped></style>
