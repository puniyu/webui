import type { Bot, LogEntry, LogLevel, Plugin } from '@/types/dashboard'

export const initialBots: Bot[] = [
	{
		id: '2854186301',
		name: '小樱',
		platform: 'QQ',
		online: true,
		received: 4238,
		sent: 1634,
		latency: 36,
	},
	{
		id: 'sora_puni_bot',
		name: '晴空',
		platform: 'Telegram',
		online: true,
		received: 2874,
		sent: 1235,
		latency: 112,
	},
	{
		id: '1387658045623107624',
		name: '白桃',
		platform: 'Discord',
		online: true,
		received: 2156,
		sent: 896,
		latency: 85,
	},
	{
		id: '2854186317',
		name: '月见',
		platform: 'QQ',
		online: false,
		received: 784,
		sent: 318,
		latency: 48,
	},
]

export const initialPlugins: Plugin[] = [
	{
		id: 'group',
		name: '群管理',
		description: '处理入群申请，拦截刷屏和违规消息。',
		version: '2.4.1',
		enabled: true,
	},
	{
		id: 'weather',
		name: '天气查询',
		description: '按城市查询实时天气和未来三天预报。',
		version: '1.3.0',
		enabled: true,
	},
	{
		id: 'reply',
		name: '关键词回复',
		description: '匹配消息中的关键词，自动回复常见问题。',
		version: '1.8.2',
		enabled: true,
	},
	{
		id: 'schedule',
		name: '定时任务',
		description: '按预设时间发送群公告和活动提醒。',
		version: '1.2.0',
		enabled: false,
	},
	{
		id: 'welcome',
		name: '入群欢迎',
		description: '向新成员发送欢迎语和群规。',
		version: '1.0.5',
		enabled: false,
	},
	{
		id: 'stats',
		name: '消息统计',
		description: '统计各群的消息量和成员活跃情况。',
		version: '2.1.3',
		enabled: true,
	},
]

const now = new Date()
export const messageHistory = [
	[8250, 3104],
	[9672, 3621],
	[7418, 2765],
	[11306, 4821],
	[9045, 3520],
	[12132, 5376],
].map(([received, sent], index) => {
	const date = new Date(now)
	date.setDate(date.getDate() - 6 + index)
	return {
		date,
		received,
		sent,
	}
})

let nextId = 0

function entry(minutesAgo: number, level: LogLevel, source: string, message: string): LogEntry {
	return { id: ++nextId, time: new Date(Date.now() - minutesAgo * 60000), level, source, message }
}

export const initialLogs: LogEntry[] = [
	entry(1, 'success', '天气查询', '已通过小樱发送杭州天气预报'),
	entry(3, 'info', '消息统计', '已更新今日消息统计'),
	entry(6, 'warning', '月见', '连接中断，等待手动连接'),
	entry(7, 'error', '月见', 'QQ 心跳请求超时，重试 3 次后失败'),
	entry(10, 'info', '关键词回复', '晴空匹配到关键词「帮助」'),
	entry(14, 'success', '群管理', '已通过 2 条入群申请'),
	entry(21, 'success', '白桃', 'Discord 连接已恢复'),
	entry(22, 'warning', '白桃', '网络延迟较高，正在重新连接'),
	entry(25, 'info', '插件管理', '已停用「入群欢迎」'),
	entry(32, 'success', '晴空', '已连接 Telegram'),
	entry(37, 'success', '小樱', '已连接 QQ'),
	entry(40, 'info', '系统', '已加载 6 个插件'),
]
