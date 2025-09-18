<template>
  <BaseRadio :radio-items="genderItems" v-model="model"> </BaseRadio>
</template>

<script setup>
import BaseRadio from '@/components/common/BaseRadio.vue'

const genderItems = [
  { displayName: '남', value: 'male' },
  { displayName: '여', value: 'female' },
]

const model = defineModel()
</script>

<style lang="scss" scoped></style>
