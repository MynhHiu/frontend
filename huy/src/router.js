import { createMemoryHistory, createRouter } from 'vue-router'

import post from './post.vue'
import postDetai from './postDetai.vue'
import login from './login.vue'
import profile from './profile.vue'
import singup from './singup.vue'

const routes = [
    {path: '/', component: post, meta: { isAuth: false }},
    {path:'/posts', component: post, meta: { isAuth: false }},
    {path: '/posts/:id', component: postDetai, meta: { isAuth: false }},
    {path: '/login', component: login, meta: { isAuth: false }},
    {path: '/singup', component: singup, meta: { isAuth: false }},
    {path: '/profile', component: profile, meta: { isAuth: true }}
]

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})
router.beforeEach((to, from, next) => {
    const currentUser = localStorage.getItem('currentUser');
    if (to.meta.isAuth && !currentUser) {
        next('/login');
    } else {
        next();
    }
})

export default router