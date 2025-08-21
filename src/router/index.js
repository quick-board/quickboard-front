import BoardHomeView from '@/views/board/BoardHomeView.vue'
import BoardPostsView from '@/views/board/BoardPostsView.vue'
import BoardView from '@/views/BoardView.vue'
import HomeView from '@/views/HomeView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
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
      },
      {
        path: '/:id/posts',
        name: 'BoardPosts',
        component: BoardPostsView,
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router
