import axios from 'axios'
import { useAccessStore } from '@/stores/access'
import { isRef, ref, unref, watch } from 'vue'
import { useRouter } from 'vue-router'

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true, // HttpOnly 쿠키 전송을 위해 필요
})

const router = useRouter()
const accessStore = useAccessStore()

//요청 인터셉터
instance.interceptors.request.use(
  (config) => {
    const token = accessStore.getter()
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
      return Promise.reject('객체 불량')
    }
    const response = error.response

    //리프레시 요청의 경우 401을 받으면 로그인 페이지로 이동
    if (response.config.url.includes('/auth/refresh')) {
      console.log('로그인페이지로 이동합니다')
      router.push('home') //todo 나중에 로그인 페이지로 변경
    }

    //요청 실패시 리프레시 요청 시도
    const statusCode = response.status
    if (statusCode === 401) {
      //리프레시 요청
      instance
        .get('/auth/refresh')
        .then((result) => {
          accessStore.getter(
            !result.data && !result.data.accessToken ? result.data.accessToken : '',
          )
        })
        .catch((error) => {
          console.log('리프레시 요청 실패')
        })
    }

    return Promise.reject(error)
  },
)

export default useAxios = (config, options = { registerWatch: false }) => {
  const { url, method, params, headers } = config
  const { onSuccess, onError, registerWatch } = options //onSuccess, onError는 성공/실패 했을때 작동할 콜백

  const data = ref(null)
  const stateLoading = ref(null)
  const stateError = ref({})

  //requestBody만 실행할때 받으면 되지 않을까??
  const execute = async (requestBody = {}) => {
    stateLoading.value = true
    try {
      const response = await instance.request(unref(url), {
        method,
        params,
        headers,
        data: typeof requestBody === 'object' ? requestBody : {}, //watch로 execute를 실행할때는 인수로 oldValue가 넘어오기 때문에 그럴 경우는 {}를 넣는다. 어차피 watch로 실행되는건 get임.
      })
      data.value = response.data

      //성공 콜백
      if (onSuccess) {
        onSuccess(response)
      }
    } catch (error) {
      console.log('error=', error)
      stateError.value = error

      //에러 콜백
      if (onError) {
        onError(error)
      }
    } finally {
      stateLoading.value = false
    }
  }

  //watch 등록할지 여부. 어차피 바뀌는건 요청 파라미터랑 헤더가 다니까.
  // 전제: 워치를 쓸건 get메서드 뿐이다...
  if (registerWatch) {
    const watchSources = []

    if (isRef(params)) {
      watchSources.push(params)
    }
    if (isRef(headers)) {
      watchSources.push(headers)
    }
    watch(watchSources, execute, { immediate: true })
  }

  //post, patch, post, delete등은 execute를 직접 실행할수있고 바디를 가질수있으므로 execute를 반환함...
  return {
    data,
    stateLoading,
    stateError,
    execute,
  }
}
