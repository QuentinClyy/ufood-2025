import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/home/home.vue'
import Restaurant from '../pages/restaurant/restaurant.vue'
import User from '../pages/user/user.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/restaurant/:id',
    name: 'Restaurant',
    component: Restaurant,
  },
  {
    path: '/user/:id',
    name: 'User',
    component: User,
  },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})
