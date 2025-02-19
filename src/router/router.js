import MainPage from '@/views/MainPage.vue';
import { createRouter, createWebHistory } from 'vue-router';
import { paths } from './routes.js';

const routes = [
    {
        path: paths.root,
        component: MainPage
    }
];

const router = createRouter({
    routes,
    history: createWebHistory(import.meta.env.VITE_BASE_URL),
    scrollBehavior(to, savedPosition) {
        if (to.hash) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({
                        el: to.hash,
                        behavior: 'smooth'
                    });
                }, 50);
            });
        }

        if (savedPosition) {
            return savedPosition;
        }

        return { top: 0 };
    }
});

export default router;
