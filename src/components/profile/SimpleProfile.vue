<template>
  <div
    class="flex transition-colors duration-500 ease-in-out hover:bg-green-300"
    @click.prevent.stop="clickOnProfilePage"
  >
    <p>{{ nickname }}</p>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  profileId: {
    type: [String, Number],
    default: null,
  },
  nickname: {
    type: String,
    default: '익명',
  },
})

const router = useRouter()

const clickOnProfilePage = () => {
  router.push({ name: 'MyPage' }) //todo 나중에 프로필페이지로 변경
}
</script>

<style lang="scss" scoped></style>
