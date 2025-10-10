import { createRouter, createWebHistory } from 'vue-router'
import FrontPage from '../views/FrontPage.vue'
import Decks from '../views/DeckPage.vue'
import SkateboardPage from '../views/SkateboardPage.vue'
import TestPage from '../views/TestPage.vue'
import Admin from '../Admin/AdminPage.vue'
import Griptape from '../views/GriptapePage.vue'

const routes = [
    { path: '/', component: FrontPage },
    { path: '/skateboard', component: SkateboardPage },
    { path: '/decks', component: Decks },
    { path: '/griptape', component: Griptape },
    { path: '/admin', component: Admin },
    { path: '/test', component: TestPage },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router