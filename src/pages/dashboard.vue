<script setup lang="ts">
import { PCard, PIcon, PStatistic, PTag } from '@puniyu/design/vue'
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

import MessageTrend from '@/components/dashboard/MessageTrend.vue'
import {
	bots,
	enabledCount,
	logLabels,
	logs,
	onlineCount,
	plugins,
	receivedToday,
	sentToday,
} from '@/stores/dashboard'

const clock = new Intl.DateTimeFormat('zh-CN', { timeStyle: 'medium', hourCycle: 'h23' })
const metrics = computed(() => [
	{
		label: '在线机器人',
		value: onlineCount.value,
		total: bots.length,
		to: { name: 'dashboard-bots' },
		icon: 'M12 3v4M9 3h3M3 10a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM8 12v3m8-3v3',
	},
	{
		label: '今日接收',
		value: receivedToday.value,
		icon: 'M12 3v11m-5-5 5 5 5-5M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
	},
	{
		label: '今日发送',
		value: sentToday.value,
		icon: 'M3 10 21 3l-7 18-3-8zM11 13 21 3',
	},
	{
		label: '已启用插件',
		value: enabledCount.value,
		total: plugins.length,
		to: { name: 'dashboard-plugins' },
		icon: 'M4 4h6v6H4zM4 14h6v6H4zM14 14h6v6h-6zM14 7h6m-3-3v6',
	},
])
</script>
<template>
	<div class="dashboard-page">
		<div class="page-heading">
			<div>
				<h1>运行概览</h1>
				<p>
					共 {{ bots.length }} 个机器人，{{ onlineCount }} 个在线，{{ bots.length - onlineCount }}
					个离线
				</p>
			</div>
		</div>
		<div class="metrics">
			<PCard v-for="metric in metrics" :key="metric.label" class="dashboard-card metric">
				<div class="summary">
					<div class="tile">
						<PIcon size="lg"><path :d="metric.icon" /></PIcon>
					</div>
					<PStatistic
						v-slot="{ formatted }"
						:label="metric.label"
						:value="metric.value"
						locale="zh-CN"
					>
						<span>{{ formatted }}</span>
						<small v-if="metric.total !== undefined" class="muted">/ {{ metric.total }}</small>
					</PStatistic>
					<RouterLink
						v-if="metric.to"
						:to="metric.to"
						:aria-label="`查看${metric.label}`"
						class="metric-link"
					/>
				</div>
			</PCard>
		</div>
		<div class="panels">
			<MessageTrend />
			<PCard class="dashboard-card">
				<div class="card-heading">
					<h2>机器人状态</h2>
					<RouterLink class="more" :to="{ name: 'dashboard-bots' }" aria-label="查看全部机器人">
						<span>全部</span>
						<PIcon name="arrow" />
					</RouterLink>
				</div>
				<div v-for="bot in bots" :key="bot.id" class="bot row">
					<span class="tile" aria-hidden="true">{{ bot.name.slice(0, 1) }}</span>
					<div>
						<strong>{{ bot.name }}</strong>
						<div class="detail muted">{{ bot.platform }}</div>
					</div>
					<div class="status">
						<span :class="{ online: bot.online }">{{ bot.online ? '在线' : '离线' }}</span>
						<div v-if="bot.online" class="detail muted">{{ bot.latency }} ms</div>
					</div>
				</div>
			</PCard>
		</div>
		<PCard class="dashboard-card">
			<div class="card-heading">
				<h2>最近动态</h2>
				<RouterLink class="more" :to="{ name: 'dashboard-logs' }" aria-label="查看全部日志">
					<span>全部</span>
					<PIcon name="arrow" />
				</RouterLink>
			</div>
			<div v-for="log in logs.slice(0, 4)" :key="log.id" class="event row">
				<time class="muted" :datetime="log.time.toISOString()">{{ clock.format(log.time) }}</time>
				<PTag :variant="log.level === 'error' ? 'danger' : log.level">{{
					logLabels[log.level]
				}}</PTag>
				<strong>{{ log.source }}</strong><span>{{ log.message }}</span>
			</div>
		</PCard>
	</div>
</template>
<style scoped>
.metrics,
.panels {
	display: grid;
	gap: 20px;
	grid-template-columns: repeat(4, minmax(0, 1fr));
}
.panels {
	grid-template-columns: minmax(0, 2fr) minmax(300px, 1fr);
}
.metric {
	position: relative;
}
.summary,
.bot,
.more {
	display: flex;
	align-items: center;
	gap: 14px;
}
.metric-link {
	position: absolute;
	inset: 0;
	border-radius: inherit;
}
.metric:has(a:hover) {
	border-color: var(--p-primary);
}
.tile {
	display: grid;
	place-items: center;
	width: 44px;
	aspect-ratio: 1;
	border-radius: 14px;
	position: relative;
	color: light-dark(#cc537e, #ff99b9);
	font-weight: 700;
}
.tile::before {
	content: '';
	position: absolute;
	inset: 0;
	border-radius: inherit;
	background: currentColor;
	opacity: 0.12;
	pointer-events: none;
}
.metric:nth-child(2) .tile,
.bot:nth-of-type(3) .tile {
	color: light-dark(#8262bf, #cbb0ff);
}
.metric:nth-child(3) .tile,
.bot:nth-of-type(4) .tile {
	color: light-dark(#437bc4, #97c6ff);
}
.metric:nth-child(4) .tile,
.bot:nth-of-type(5) .tile,
.online {
	color: light-dark(#218369, #73d8bc);
}
.summary :deep(dl) {
	white-space: nowrap;
}
.summary :deep(dd) {
	font: var(--p-font-page);
	font-size: 28px;
	font-variant-numeric: tabular-nums;
}
small {
	font-size: 16px;
	font-weight: 500;
}
.more {
	min-height: var(--p-size-touch);
	gap: 4px;
	color: var(--p-link);
	text-decoration: none;
	font: var(--p-font-label);
}
.more:hover {
	text-decoration: underline;
}
.row + .row {
	border-top: 1px solid var(--p-border);
}
.bot {
	min-height: 72px;
}
.bot .tile {
	width: 38px;
	border-radius: 12px;
}
.status {
	margin-left: auto;
	text-align: right;
	font: var(--p-font-label);
	color: var(--p-foreground-secondary);
}
.status span::before {
	content: '';
	display: inline-block;
	width: 7px;
	height: 7px;
	border-radius: 50%;
	background: currentColor;
	margin-right: 6px;
	vertical-align: middle;
}
.detail {
	font: var(--p-font-caption);
	margin-top: 2px;
}
.event {
	display: grid;
	grid-template-columns: 76px 58px 110px 1fr;
	gap: 12px;
	align-items: center;
	justify-items: start;
	padding: 12px 0;
}
.event:last-child {
	padding-bottom: 0;
}
time {
	font: var(--p-font-code);
	font-size: 13px;
}
@media (prefers-reduced-motion: no-preference) {
	.metric {
		transition: border-color var(--p-transition-normal);
	}
}
@media (width < 1024px) {
	.panels {
		grid-template-columns: minmax(0, 1fr);
	}
	.metrics,
	.panels {
		gap: 16px;
	}
	.summary {
		flex-direction: column;
		align-items: start;
		gap: 8px;
	}
}
@media (width < 768px) {
	.metrics {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
	}
	.tile {
		width: 34px;
		border-radius: 10px;
	}
	.summary :deep(dd) {
		font: var(--p-font-page);
		font-variant-numeric: tabular-nums;
	}
	.event {
		grid-template-columns: auto auto 1fr;
		gap: 8px;
	}
	.event > :last-child {
		grid-column: 1/-1;
	}
}
@media (width < 360px) {
	.summary :deep(dt) {
		font: var(--p-font-caption);
	}
	.summary :deep(dd) {
		font-size: 21px;
	}
}
</style>
