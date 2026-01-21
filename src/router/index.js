import { createRouter, createWebHistory } from 'vue-router'

import Login from '../auth/Login.vue'
import Register from '../auth/Register.vue'


const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  },
  {
    path: '/beranda',
    name: 'Beranda',
    component: () => import('../pages/beranda/beranda.vue')
  },
  {
    path: '/venue',
    name: 'Venue',
    component: () => import('../pages/venue/venue.vue')
  },
  {
    path: '/aktivitas',
    name: 'Aktivitas',
    component: () => import('../pages/aktivitas/aktivitas.vue')
  },
  {
    path: '/venue/:id',
    name: 'VenueDetail',
    component: () => import('../pages/venue/detail.vue')
  },
  {
    path: '/venue/:id/payment',
    name: 'VenuePayment',
    component: () => import('../pages/venue/payment.vue')
  },
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('../pages/blog/blog.vue')
  },
  {
    path: '/blog/:id',
    name: 'BlogDetail',
    component: () => import('../pages/blog/detail.vue')
  },
  {
    path:'/aktivitas/aktivitas-mabar/:id',
    name:'AktivitasMabarDetail',
    component: () => import('../pages/aktivitas/detail_mabar.vue')
  },
  {
    path:'/aktivitas/aktivitas-kompetisi/:id',
    name:'AktivitasKompetisiDetail',
    component: () => import('../pages/aktivitas/detail_kompetisi.vue')
  },
  {
    path:'/aktivitas/aktivitas-sparring/:id',
    name:'AktivitasSparringDetail',
    component: () => import('../pages/aktivitas/detail_sparring.vue')
  },
  {
    path:'/profile',
    name:'Profil',
    component: () => import('../auth/Profile.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
