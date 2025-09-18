<template>
  <form method="post" @submit.prevent.stop="handleSubmit">
    <fieldset class="space-y-5">
      <legend class="col-span-4">회원 정보를 입력하세요</legend>

      <!-- username -->
      <div class="flex justify-between items-center space-x-10">
        <div>
          <span>아이디</span>
        </div>
        <stateful-input
          v-model:value="username"
          v-model:state="usernameState"
          :input-attrs="{ autocomplete: 'username' }"
          :label-attrs="{ value: 'username' }"
          :need-check="true"
        />
      </div>

      <!-- 패스워드 -->
      <div class="flex justify-between items-center space-x-10">
        <div>
          <span>비밀번호</span>
        </div>
        <stateful-input
          v-model:value="password"
          v-model:state="passwordState"
          :input-attrs="{ autocomplete: 'current-password' }"
          :label-attrs="{ value: 'password' }"
          type="password"
          :need-check="true"
        />
      </div>

      <!-- 닉네임 -->
      <div class="flex justify-between items-center space-x-10">
        <div>
          <span>닉네임</span>
        </div>
        <stateful-input
          v-model:value="nickname"
          v-model:state="nicknameState"
          :label-attrs="{ value: 'nickname' }"
          :need-check="true"
        />
      </div>

      <!-- 성 -->
      <div class="flex justify-between items-center space-x-10">
        <div>
          <span>성</span>
        </div>
        <stateful-input
          v-model:value="firstname"
          v-model:state="firstnameState"
          :label-attrs="{ value: 'firstname' }"
        />
      </div>

      <!-- 이름 -->
      <div class="flex justify-between items-center space-x-10">
        <div>
          <span>이름</span>
        </div>
        <stateful-input
          v-model:value="lastname"
          v-model:state="lastnameState"
          :label-attrs="{ value: 'lastname' }"
        />
      </div>

      <!-- 성별  -->
      <div class="flex justify-between items-center space-x-10">
        <span class="shrink-0 whitespace-nowrap">성별</span>
        <div class="flex justify-self-center">
          <gender-radio v-model="gender" class="justify-self-start" />
        </div>
      </div>

      <!-- 하단 버튼들 -->
      <div class="flex justify-center space-x-10">
        <button
          type="button"
          @click="handleCancel"
          class="rounded-md bg-red-400 px-5 transition-colors hover:bg-red-600"
        >
          취소
        </button>
        <button
          type="submit"
          class="rounded-md bg-blue-400 px-5 transition-colors hover:bg-blue-600"
        >
          가입
        </button>
      </div>
    </fieldset>
  </form>
</template>

<script setup>
import GenderRadio from '@/components/profile/GenderRadio.vue'
import useAxios from '@/composables/useAxios'
import { computed, ref, unref, watch } from 'vue'
import { useRouter } from 'vue-router'
import StatefulInput from '@/components/common/StatefulInput.vue'

const router = useRouter()

const username = ref('')
const password = ref('')
const nickname = ref('')
const firstname = ref('')
const lastname = ref('')
const gender = ref('')

const usernameState = ref('idle')
const passwordState = ref('idle')
const nicknameState = ref('idle')
const firstnameState = ref('idle')
const lastnameState = ref('idle')

const usernameCheck = computed(() => usernameState.value === 'success')
const nicknameCheck = computed(() => nicknameState.value === 'success')

//username
const usernameParams = computed(() => ({
  username: unref(username),
}))
const {
  body: { content: usernameExists },
  execute: usernameExecute,
} = useAxios(
  { url: '/api/accounts/account/exists', method: 'get', params: usernameParams },
  { registerWatch: false, immediate: false }, //값이 바뀔때가 아니라 여기서 상태변경시에 호출할거니 execute를 가져옴
)
watch(usernameState, async (changed) => {
  if (changed === 'unchecked') {
    usernameState.value = 'checking'
    try {
      await usernameExecute()
      if (usernameExists.value) {
        //존재하는 아이디
        usernameState.value = 'fail'
        return
      }
      usernameState.value = 'success'
      console.log('username 검증 성공')
    } catch (error) {
      console.error('에러 발생', error)
      usernameState.value = 'fail'
    }
  }
})

//nickname
const nicknameParams = computed(() => ({
  nickname: unref(nickname),
}))
const {
  body: { content: nicknameExists },
  execute: nicknameExecute,
} = useAxios(
  { url: '/api/profiles/profile/exists', method: 'get', params: nicknameParams },
  { registerWatch: false, immediate: false }, //값이 바뀔때가 아니라 여기서 상태변경시에 호출할거니 execute를 가져옴
)
watch(nicknameState, async (changed) => {
  if (changed === 'unchecked') {
    nicknameState.value = 'checking'
    try {
      await nicknameExecute()
      if (nicknameExists.value) {
        //존재하는 아이디
        nicknameState.value = 'fail'
        return
      }
      nicknameState.value = 'success'
      console.log('nickname 검증 성공')
    } catch (error) {
      console.error('에러 발생', error)
      nicknameState.value = 'fail'
    }
  }
})

//password
watch(passwordState, (change) => {
  if (change === 'unchecked') {
    if (password.value.match('^(?=.*[A-Za-z])(?=.*\\d)\\S{8,}$')) {
      passwordState.value = 'success'
      return
    }
    console.log('password=', password.value)
    passwordState.value = 'fail'
  }
})

const handelCancel = () => {
  router.push({ name: 'home' })
}

const handleSubmit = () => {
  if (confirm('정말 가입하시겠습니까')) {
    console.log('가입절차')
    return
  }
  return
}
</script>

<style lang="scss" scoped></style>
