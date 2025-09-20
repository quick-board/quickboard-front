<template>
  <div class="flex justify-center py-50">
    <app-loading v-if="stateLoading" />
    <app-error v-else-if="stateError" :message="stateError" />
    <profile-card v-else :profile="profileData" />
  </div>
</template>

<script setup>
import AppError from '@/components/common/AppError.vue'
import AppLoading from '@/components/common/AppLoading.vue'
import ProfileCard from '@/components/profile/ProfileCard.vue'
import useAxios from '@/composables/useAxios'
import { useAccessStore } from '@/stores/access'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

const { details } = storeToRefs(useAccessStore())

const {
  stateLoading,
  stateError,
  body: { content },
} = useAxios(
  { url: '/api/profiles/' + details.value.profileId, method: 'get' },
  { registerWatch: false, immediate: true },
)

const profileData = computed(() => ({
  nickname: content.value.nickname ?? '',
  firstname: content.value.firstName ?? '',
  lastname: content.value.lastName ?? '',
  gender: content.value.gender ?? 'None',
  createdAt: content.value.createdAt ?? '',
}))
</script>

<style lang="scss" scoped></style>
