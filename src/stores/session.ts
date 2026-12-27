import { mockLogin } from '@/mocks/login'
import type { LoginInput, LoginResult } from '@/types/login'

const mockLoginKey = 'puniyu:mock-login'
type StorageName = 'localStorage' | 'sessionStorage'
const fallback: Partial<Record<StorageName, boolean>> = {}

function hasMarker(name: StorageName) {
	if (fallback[name] !== undefined) return fallback[name]
	try {
		return window[name].getItem(mockLoginKey) === 'true'
	} catch {
		return false
	}
}

function setMarker(name: StorageName, active: boolean) {
	try {
		if (active) window[name].setItem(mockLoginKey, 'true')
		else window[name].removeItem(mockLoginKey)
		delete fallback[name]
	} catch {
		fallback[name] = active
	}
}

export function isLoggedIn(): boolean {
	return import.meta.env.DEV && (hasMarker('sessionStorage') || hasMarker('localStorage'))
}

export function logout(): void {
	setMarker('sessionStorage', false)
	setMarker('localStorage', false)
}

export async function login(input: LoginInput): Promise<LoginResult> {
	const result = await mockLogin(input)
	if (result.success) {
		setMarker('sessionStorage', !input.remember)
		setMarker('localStorage', input.remember)
	}
	return result
}

export function isLogoutEvent(event: StorageEvent): boolean {
	return event.key === mockLoginKey && event.newValue === null
}
