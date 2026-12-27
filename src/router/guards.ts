import { onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter, type RouteLocationNormalized } from 'vue-router'

import { isLoggedIn, isLogoutEvent } from '@/stores/session'

export function sessionGuard(to: RouteLocationNormalized) {
	if (to.meta.requiresAuth && !isLoggedIn()) return { name: 'login' }
	if (to.name === 'login' && isLoggedIn()) return { name: 'dashboard' }
}

export function useSessionGuard() {
	const route = useRoute()
	const router = useRouter()

	function checkAccess() {
		const redirect = sessionGuard(route)
		if (redirect) void router.replace(redirect)
	}

	function onStorage(event: StorageEvent) {
		if (isLogoutEvent(event)) checkAccess()
	}

	onMounted(() => {
		window.addEventListener('pageshow', checkAccess)
		window.addEventListener('storage', onStorage)
	})

	onUnmounted(() => {
		window.removeEventListener('pageshow', checkAccess)
		window.removeEventListener('storage', onStorage)
	})
}
