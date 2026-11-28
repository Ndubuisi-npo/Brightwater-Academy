import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import Layout from '@/components/Layout.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: Layout,
    children: [
      { path: '', name: 'home', component: () => import('@/pages/Home.vue') },
      { path: 'our-school', name: 'our-school', component: () => import('@/pages/OurSchool.vue') },
      { path: 'academics', name: 'academics', component: () => import('@/pages/Academics.vue') },
      { path: 'admissions', name: 'admissions', component: () => import('@/pages/Admissions.vue') },
      { path: 'student-life', name: 'student-life', component: () => import('@/pages/StudentLife.vue') },
      { path: 'news', name: 'news', component: () => import('@/pages/News.vue') },
      { path: 'contact', name: 'contact', component: () => import('@/pages/Contact.vue') },
      { path: ':pathMatch(.*)*', name: 'not-found', component: () => import('@/pages/NotFound.vue') }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, top: 110, behavior: 'smooth' }
    }
    return { top: 0 }
  }
})

export default router
