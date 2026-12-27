export interface Bot {
	id: string
	name: string
	platform: string
	online: boolean
	received: number
	sent: number
	latency: number
}

export interface Plugin {
	id: string
	name: string
	description: string
	version: string
	enabled: boolean
}

export type LogLevel = 'info' | 'success' | 'warning' | 'error'

export interface LogEntry {
	id: number
	time: Date
	level: LogLevel
	source: string
	message: string
}
