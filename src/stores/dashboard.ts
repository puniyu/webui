import { computed, reactive } from 'vue'

import { initialBots, initialLogs, initialPlugins, messageHistory } from '@/mocks/dashboard'
import type { Bot, LogEntry, LogLevel, Plugin } from '@/types/dashboard'

export const logLabels: Record<LogLevel, string> = {
	info: '信息',
	success: '成功',
	warning: '警告',
	error: '错误',
}

export const bots = reactive(initialBots.map((bot) => ({ ...bot })))
export const plugins = reactive(initialPlugins.map((plugin) => ({ ...plugin })))
export const logs = reactive<LogEntry[]>([...initialLogs])

export const onlineCount = computed(() => bots.filter((bot) => bot.online).length)
export const enabledCount = computed(() => plugins.filter((plugin) => plugin.enabled).length)
export const receivedToday = computed(() => bots.reduce((sum, bot) => sum + bot.received, 0))
export const sentToday = computed(() => bots.reduce((sum, bot) => sum + bot.sent, 0))

const formattedHistory = messageHistory.map(({ date, received, sent }) => ({
	label: `${date.getMonth() + 1}/${date.getDate()}`,
	received,
	sent,
}))

export const weeklyMessages = computed(() => [
	...formattedHistory,
	{ label: '今天', received: receivedToday.value, sent: sentToday.value },
])

let nextId = Math.max(0, ...initialLogs.map((log) => log.id))

function entry(level: LogLevel, source: string, message: string): LogEntry {
	return { id: ++nextId, time: new Date(), level, source, message }
}

export function setBotOnline(bot: Bot, online: boolean): void {
	if (bot.online === online) return
	bot.online = online
	logs.unshift(
		entry(online ? 'success' : 'info', bot.name, (online ? '已连接 ' : '已断开 ') + bot.platform),
	)
}

export function setPluginEnabled(plugin: Plugin, enabled: boolean): void {
	if (plugin.enabled === enabled) return
	plugin.enabled = enabled
	logs.unshift(
		entry(
			enabled ? 'success' : 'info',
			'插件管理',
			(enabled ? '已启用「' : '已停用「') + plugin.name + '」',
		),
	)
}
