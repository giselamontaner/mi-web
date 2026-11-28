import Home from "@/pages/home/Home.vue";
import About from "@/pages/about/About.vue";
import contact from "@/pages/contact/contact.vue";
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
      path: '/contacto',
      name: 'contact',
      component: contact
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})