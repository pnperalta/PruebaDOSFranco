import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/ejdos',
      name: 'ejdos',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/ejtres',  
      name: 'ejtres',
      component: () => import('../views/ejtres.vue'),
    },
    {
      path: '/ejcuatro',  
      name: 'ejcuatro',
      component: () => import('../views/ejcuatro.vue'),
    }
  ],
})

export default router
