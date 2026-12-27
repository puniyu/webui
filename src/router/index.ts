import { createRouter, createWebHistory } from 'vue-router'

import { APP_NAME } from '@/config'
import { isLoggedIn } from '@/stores/session'

import { dashboardRoutes } from './dashboard'
import { sessionGuard } from './guards'

const router = createRouter({
	history: createWebHistory(),
	scrollBehavior: () => ({ top: 0 }),
	routes: [
		{ path: '/', redirect: () => ({ name: isLoggedIn() ? 'dashboard' : 'login' }) },
		{
			path: '/dashboard',
			component: () => import('@/components/dashboard/DashboardLayout.vue'),
			meta: { requiresAuth: true },
			children: dashboardRoutes,
		},
		{
			path: '/login',
			name: 'login',
			component: () => import('@/pages/login.vue'),
			meta: { title: '登录' },
		},
		{
			path: '/:pathMatch(.*)*',
			name: 'not-found',
			component: () => import('@/pages/404.vue'),
			meta: { title: '页面未找到' },
		},
	],
})

router.beforeEach(sessionGuard)

router.afterEach((to, _from, failure) => {
	if (!failure) document.title = `${to.meta.title} · ${APP_NAME}`
})

export default router
