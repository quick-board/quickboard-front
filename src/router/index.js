import BoardHomeView from '@/views/board/BoardHomeView.vue'
import BoardPostCreateView from '@/views/board/board_post/BoardPostCreateView.vue'
import BoardPostsView from '@/views/board/BoardPostsView.vue'
import BoardView from '@/views/BoardView.vue'
import HomeView from '@/views/HomeView.vue'
import MyPageHomeView from '@/views/my_page/MyPageHomeView.vue'
import MyPageView from '@/views/MyPageView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import BoardPostHomeView from '@/views/board/board_post/BoardPostHomeView.vue'
import BoardPostDisplayView from '@/views/board/board_post/BoardPostDisplayView.vue'
import LoginView from '@/views/LoginView.vue'
import SignUpView from '@/views/SignUpView.vue'
import { useAccessStore } from '@/stores/access'
import { storeToRefs } from 'pinia'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    beforeEnter: () => {
      router.replace('/boards/1/posts')
    },
  },
  {
    path: '/boards',
    name: 'boards',
    component: BoardView,
    children: [
      {
        path: '',
        name: 'BoardHome',
        component: BoardHomeView,
        beforeEnter: () => {
          router.replace('/boards/1/posts')
        },
      },
      {
        path: ':boardId/posts',
        name: 'BoardPosts',
        component: BoardPostsView,
        children: [
          {
            path: '',
            name: 'BoardPostHome',
            component: BoardPostHomeView,
          },
          {
            path: 'new',
            name: 'BoardPostsCreate',
            component: BoardPostCreateView,
          },
          {
            path: ':postId',
            name: 'BoardPostDisplay',
            props: true,
            component: BoardPostDisplayView,
          },
        ],
      },
    ],
  },
  {
    path: '/my-page',
    name: 'MyPage',
    component: MyPageView,
    children: [
      {
        path: '',
        name: 'MyPageHome',
        component: MyPageHomeView,
        meta: { requiresAuth: true },
      },
    ],
  },

  {
    path: '/login',
    name: 'Login',
    component: LoginView,
  },

  {
    path: '/sign-up',
    name: 'SignUp',
    component: SignUpView,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

router.beforeEach((to, from, next) => {
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    //로그인이 필요한 경로에 접근하면 검사
    const { isValidated } = storeToRefs(useAccessStore())
    if (!isValidated.value) {
      //로그인 안된 경우
      console.log(to.fullPath, '는 로그인이 필요합니다')
      next({ name: 'Login' })
    } else {
      //로그인 된 경우
      next()
    }
  } else {
    next()
  }
})

export default router
