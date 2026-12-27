import type { RouteRecordRaw } from 'vue-router'

export const dashboardRoutes = [
	{
		path: '',
		name: 'dashboard',
		meta: {
			title: '运行概览',
			icon: 'M5 3h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM16 3h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2V5q0-2 2-2ZM5 14h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2v-3q0-2 2-2ZM16 14h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2v-3q0-2 2-2Z',
		},
		component: () => import('@/pages/dashboard.vue'),
	},
	{
		path: 'bots',
		name: 'dashboard-bots',
		meta: {
			title: '机器人',
			icon: 'M12 3v4M10 3h4M7 7h10a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4ZM8 12v2m8-2v2M1 12v3m22-3v3',
		},
		component: () => import('@/pages/dashboard/bots.vue'),
	},
	{
		path: 'plugins',
		name: 'dashboard-plugins',
		meta: {
			title: '插件管理',
			icon: 'M4 5h5a3 3 0 1 1 6 0h4v5a3 3 0 1 1 0 6v4h-5a3 3 0 1 0-6 0H4v-5a3 3 0 1 0 0-6Z',
		},
		component: () => import('@/pages/dashboard/plugins.vue'),
	},
	{
		path: 'logs',
		name: 'dashboard-logs',
		meta: {
			title: '运行日志',
			icon: 'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 8h8M8 12h8M8 16h5',
		},
		component: () => import('@/pages/dashboard/logs.vue'),
	},
] satisfies RouteRecordRaw[]
