export type Credentials = {
	username: string
	password: string
}

export type LoginInput = Credentials & { remember: boolean }

export type LoginResult = { success: true } | { success: false; message: string }
