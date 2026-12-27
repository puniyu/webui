<script setup lang="ts">
import { PButton, PCard, PIcon, PTag } from '@puniyu/design/vue'

import { bots, onlineCount, setBotOnline } from '@/stores/dashboard'
</script>

<template>
	<div class="dashboard-page">
		<div class="page-heading">
			<div>
				<h1>机器人</h1>
				<p>在线 {{ onlineCount }} / {{ bots.length }}</p>
			</div>
		</div>
		<div class="resource-grid">
			<PCard v-for="bot in bots" :key="bot.id" class="dashboard-card">
				<div class="card-heading">
					<div class="resource-heading">
						<span class="resource-icon">
							<PIcon size="lg">
								<path d="M12 3v4M10 3h4M3 12H1m22 0h-2M8 12v2m8-2v2M10 17h4" />
								<rect x="3" y="7" width="18" height="14" rx="5" />
							</PIcon>
						</span>
						<h2>{{ bot.name }}</h2>
					</div>
					<PTag :variant="bot.online ? 'success' : 'neutral'">
						{{ bot.online ? '在线' : '离线' }}
					</PTag>
				</div>
				<p class="account muted">{{ bot.platform }} · {{ bot.id }}</p>
				<dl>
					<div>
						<dt class="muted">今日接收</dt>
						<dd>{{ bot.received.toLocaleString('zh-CN') }}</dd>
					</div>
					<div>
						<dt class="muted">今日发送</dt>
						<dd>{{ bot.sent.toLocaleString('zh-CN') }}</dd>
					</div>
					<div>
						<dt class="muted">延迟</dt>
						<dd>{{ bot.online ? bot.latency + ' ms' : '—' }}</dd>
					</div>
				</dl>
				<PButton
					:variant="bot.online ? 'secondary' : 'primary'"
					:aria-label="(bot.online ? '断开连接' : '连接') + ' ' + bot.name"
					@click="setBotOnline(bot, !bot.online)"
				>
					{{ bot.online ? '断开连接' : '连接' }}
				</PButton>
			</PCard>
		</div>
	</div>
</template>

<style scoped>
.account {
	margin: var(--p-spacing-md) 0;
	overflow-wrap: anywhere;
	font: var(--p-font-code);
}

dl {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	border-top: 1px solid var(--p-border);
	padding-top: var(--p-spacing-lg);
	margin: var(--p-spacing-lg) 0 var(--p-spacing-xl);
	font: var(--p-font-caption);
}

dd {
	margin: var(--p-spacing-xs) 0 0;
	font: var(--p-font-component);
	font-variant-numeric: tabular-nums;
}

button {
	width: 100%;
}

@media (width < 768px), (pointer: coarse) {
	button {
		min-height: var(--p-size-touch);
	}
}
</style>
