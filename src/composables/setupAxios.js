import { useAccessStore } from '@/stores/access'
import axios from 'axios'
import { useRouter } from 'vue-router'

/**
 * axios의 인터셉터 설정
 */

/**
 * useAccess()를 통해서 매번 새로운 객체를 만들어쓰고 있는데(#22) 그 이유는 최상위 스코프에 만들어쓰게되면 useAccess()의 호출 시점이 피니아 저장소 생성시점보다 앞서게 되어 오류를 일으킴.
 * 따라서 더 나은 방법을 찾기 전까지는 어쩔수 없을듯. useRouter()도 마찬가지임.
 */

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true, // HttpOnly 쿠키 전송을 위해 필요
})

//요청 인터셉터
instance.interceptors.request.use(
  (config) => {
    const token = useAccessStore().getter()
    if (token) {
      config.headers.Authorization = 'Bearer ' + token
    }
    return config
  },
  (error) => {
    console.log('request 인터셉터 진입 :', error.message)
    return Promise.reject(error)
  },
)

//응답 인터셉터
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log('response 인터셉터 진입 ', error.message)

    if (!error.response) {
      console.log('401외 에러임')
      return Promise.reject(error)
    }
    const response = error.response

    //리프레시 요청의 경우 401을 받으면 로그인 페이지로 이동
    if (response.config.url.includes('/auth/refresh')) {
      console.log('로그인페이지로 이동합니다')
      useAccessStore().reset()
      useRouter().push('home') //todo 나중에 로그인 페이지로 변경
    }

    //요청 실패시 리프레시 요청 시도
    const statusCode = response.status
    if (statusCode === 401) {
      //리프레시 요청
      instance
        .get('/auth/refresh')
        .then((result) => {
          if (!result.data && !result.data.accessToken) {
            useAccessStore().setter(result.data.accessToken)
          }
        })
        .catch((error) => {
          console.log('리프레시 요청 실패')
        })
    }

    return Promise.reject(error)
  },
)

export default instance
