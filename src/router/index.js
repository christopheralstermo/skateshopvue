import { createRouter, createWebHistory } from 'vue-router'
import FrontPage from '../views/FrontPage.vue'
import Decks from '../views/Decks.vue'
import SkateboardPage from '../views/SkateboardPage.vue'
import Admin from '../Admin/AdminPage.vue'
import TestPage from '../views/TestPage.vue'

const routes = [
    { path: '/', component: FrontPage },
    { path: '/skateboard', component: SkateboardPage },
    { path: '/decks', component: Decks },
    { path: '/admin', component: Admin },
    { path: '/test', component: TestPage },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router