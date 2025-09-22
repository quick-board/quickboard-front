import { computed, isReactive, isRef, ref, unref, watch } from 'vue'
import instance from './setupAxios'

const useAxios = (config, options = { registerWatch: false, immediate: false }) => {
  const { url, method, params = {}, headers = {} } = config
  const { onSuccess, onError, registerWatch, immediate } = options //onSuccess, onError는 성공/실패 했을때 작동할 콜백

  const body = ref(null)
  const stateLoading = ref(null)
  const stateError = ref({})
  const content = computed(() => {
    if (!body.value) {
      return null
    }
    return Object.hasOwn(body.value, 'page') ? body.value.content : body.value
  })
  const page = computed(() => {
    if (!body.value) {
      return null
    }
    return Object.hasOwn(body.value, 'page') ? body.value.page : null
  })

  //requestBody만 실행할때 받으면 되지 않을까??
  const execute = async (requestBody = {}) => {
    stateLoading.value = true
    try {
      const response = await instance.request(unref(url), {
        method: unref(method),
        params: unref(params),
        headers: unref(headers),
        data: typeof requestBody === 'object' ? requestBody : {}, //axios는 get요청의 경우 바디를 무시함
      })
      body.value = response.data
      stateError.value = false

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
  const refresh = () => execute()

  //watch 등록할지 여부. 어차피 바뀌는건 요청 파라미터랑 헤더가 다니까.
  // 전제: 워치를 쓸건 get메서드 뿐이다...
  if (registerWatch) {
    const watchSources = []

    if (isRef(url)) {
      watchSources.push(url)
    }
    if (isRef(params) || isReactive(params)) {
      watchSources.push(params)
    }
    if (isRef(headers) || isReactive(headers)) {
      watchSources.push(headers)
    }
    watch(watchSources, refresh, { immediate: true, deep: true }) //execute의 인수로 watchSources의 oldValue가 넘어감... 지금은 활용할 생각없으니 refresh()를 호출
  } else if (immediate) {
    execute()
  }

  //post, patch, post, delete등은 execute를 직접 실행할수있고 바디를 가질수있으므로 execute를 반환함...
  return {
    body: { content, page }, //ref body를 직접반환하지 않는 이유는 execute가 비동기이기 때문에 body.value가 처음에 null일것이다. 이때 toRef로 구조분해하면 null을 구조분해해버림.
    stateLoading,
    stateError,
    execute,
  }
}

export default useAxios
