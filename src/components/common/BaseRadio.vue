<template>
  <fieldset class="flex items-center justify-start">
    <legend hidden>{{ radioId }}</legend>
    <AppList list-type="ul" :items="radioItems" class="flex">
      <template #item="{ index, item }">
        <div class="m-2">
          <input
            :id="indexToId(index)"
            :name="radioId"
            type="radio"
            :value="item.value"
            v-model="model"
          />
          <label :for="indexToId(index)">{{ item.displayName }}</label>
        </div>
      </template>
    </AppList>
  </fieldset>
</template>

<script setup>
import AppList from './AppList.vue'

const props = defineProps({
  radioItems: {
    type: Array, //item은 displayName, value 속성을 가져야함
    default: () => [],
  },
})

const model = defineModel()
const radioId = `id-${crypto.randomUUID()}`

const indexToId = (index) => `${radioId}-${index}`
</script>

<style lang="scss" scoped></style>
