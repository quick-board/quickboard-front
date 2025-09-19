<template>
  <BaseRadio :radio-items="genderItems" v-model="model"> </BaseRadio>
</template>

<script setup>
import BaseRadio from '@/components/common/BaseRadio.vue'

const genderItems = [
  { displayName: '남', value: 'MALE' },
  { displayName: '여', value: 'FEMALE' },
]

const model = defineModel()
</script>

<style lang="scss" scoped></style>
