<template>
  <div>
    <label class="sr-only" :for="id">{{ labelAttrs.value }}</label>
    <input
      :id="id"
      :class="inputClass"
      :type="type"
      v-bind="inputAttrs"
      v-model="value"
      @focus="onFocus"
      @blur="onBlur"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const id = crypto.randomUUID()
const props = defineProps({
  type: {
    type: String,
    default: () => 'text',
    validator(value) {
      return ['text', 'password', 'search'].includes(value)
    },
  },
  needCheck: {
    type: Boolean,
    default: () => false,
  },
  labelAttrs: {
    type: Object,
    default: () => {
      value: ''
    },
  },
  inputAttrs: {
    type: Object,
    default: () => {},
  },
})
const emits = defineEmits(['unchecked'])
const value = defineModel('value')

//idle(초기상태), focused(포커스가 있을때), unchecked(포커스가 사라진 상태), checking(검사중), fail(검증 실패), success(검증 성공)
const state = defineModel('state', {
  default: () => 'idle',
  validator(value) {
    return ['idle', 'focused', 'unchecked', 'checking', 'fail', 'success'].includes(value)
  },
})

// 공통 스타일
const baseCls =
  'block w-72 min-w-0 rounded-md border px-3 py-2 ' +
  'transition-colors duration-200 focus-visible:outline-none ' +
  'disabled:opacity-50 disabled:cursor-not-allowed'

// 상태별 추가 클래스
const stateClsMap = {
  idle: 'border-slate-300 focus-visible:ring-2 focus-visible:ring-blue-500',
  focused: 'border-blue-500 ring-2 ring-blue-500', // 포커스 상태를 state로 표현
  unchecked: 'border-amber-400 bg-amber-50 text-amber-900', // 확인 전(선택: 색 약하게)
  checking: 'border-slate-300 ring-2 ring-blue-400 animate-pulse cursor-wait',
  success: 'border-green-500 bg-green-50 text-green-800 ring-2 ring-green-500',
  fail: 'border-red-500 bg-red-50 text-red-800 ring-2 ring-red-500',
}

// 최종 바인딩용
const inputClass = computed(() => [baseCls, stateClsMap[state.value] ?? stateClsMap.idle])

function onFocus() {
  state.value = 'focused'
}
function onBlur() {
  if (value.value?.trim() === '') {
    state.value = 'idle'
    return
  } else if (!props.needCheck) {
    state.value = 'success'
    return
  }
  state.value = 'unchecked'
}
</script>

<style lang="scss" scoped></style>
