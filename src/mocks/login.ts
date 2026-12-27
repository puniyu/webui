import type { Credentials, LoginResult } from '@/types/login'

const mockCredential = import.meta.env.DEV ? 'admin' : ''

export async function mockLogin(input: Credentials): Promise<LoginResult> {
	if (!import.meta.env.DEV) return { success: false, message: '登录服务尚未接入。' }

	await new Promise((resolve) => setTimeout(resolve, 400))
	if (input.username.trim() !== mockCredential || input.password !== mockCredential) {
		return { success: false, message: '用户名或密码错误。' }
	}
	return { success: true }
}
