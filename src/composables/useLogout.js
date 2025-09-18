import useAxios from './useAxios'
import { useAccessStore } from '@/stores/access'

const useLogout = async () => {
  const { execute } = useAxios(
    { url: '/api/auth/logout', method: 'post' },
    { registerWatch: false, immediate: false },
  )

  const { reset } = useAccessStore()

  try {
    await execute() //리프레시 토큰 제거 요청
  } catch (error) {
    console.log('로그아웃 실패')
    return
  } finally {
    reset() //액세스 토큰 제거
  }
}

export default useLogout
