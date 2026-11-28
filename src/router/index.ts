import Home from "@/pages/home/Home.vue";
import About from "@/pages/about/About.vue";
import { createRouter, createWebHashHistory } from "vue-router";


export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/sobre-mi',
      name: 'about',
      component: About
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})