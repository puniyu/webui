<script setup lang="ts">
import { PButton, PCard, PIcon, PInput, PSelect, PTag } from '@puniyu/design/vue'
import { computed, ref } from 'vue'

import { logs, logLabels } from '@/stores/dashboard'
import type { LogLevel } from '@/types/dashboard'

const query = ref('')
const level = ref<LogLevel | ''>('')

const filtered = computed(() => {
	const keyword = query.value.trim().toLowerCase()
	return logs.filter(
		(entry) =>
			(!level.value || entry.level === level.value) &&
			[entry.source, entry.message].some((text) => text.toLowerCase().includes(keyword)),
	)
})

const timestamp = new Intl.DateTimeFormat('zh-CN', {
	month: '2-digit',
	day: '2-digit',
	hour: '2-digit',
	minute: '2-digit',
	second: '2-digit',
	hour12: false,
})

function reset() {
	query.value = ''
	level.value = ''
}
</script>

<template>
	<div class="dashboard-page">
		<div class="page-heading">
			<div>
				<h1>运行日志</h1>
				<p aria-live="polite">显示 {{ filtered.length }} 条，共 {{ logs.length }} 条</p>
			</div>
			<div class="filters">
				<PInput
					v-model="query"
					type="search"
					aria-label="搜索来源或消息"
					placeholder="搜索来源或消息"
				>
					<template #prefix>
						<PIcon>
							<circle cx="10" cy="10" r="7" />
							<path d="m15 15 6 6" />
						</PIcon>
					</template>
				</PInput>
				<PSelect v-model="level" aria-label="日志级别">
					<option value="">全部级别</option>
					<option v-for="(label, key) in logLabels" :key="key" :value="key">
						{{ label }}
					</option>
				</PSelect>
			</div>
		</div>
		<PCard class="dashboard-card">
			<ul v-if="filtered.length">
				<li v-for="entry in filtered" :key="entry.id">
					<time class="muted" :datetime="entry.time.toISOString()">
						{{ timestamp.format(entry.time) }}
					</time>
					<PTag :variant="entry.level === 'error' ? 'danger' : entry.level">
						{{ logLabels[entry.level] }}
					</PTag>
					<strong>{{ entry.source }}</strong>
					<span class="message">{{ entry.message }}</span>
				</li>
			</ul>
			<div v-else class="empty">
				<p>没有符合条件的日志</p>
				<PButton variant="secondary" @click="reset">重置筛选</PButton>
			</div>
		</PCard>
	</div>
</template>

<style scoped>
.filters {
	display: grid;
	grid-template-columns: minmax(0, 1fr) 124px;
	gap: var(--p-spacing-md);
	width: min(100%, 420px);
}

.filters :deep(.p-input-group),
.filters :deep(.p-select) {
	min-width: 0;
}

ul {
	margin: 0;
	padding: 0;
	list-style: none;
}

li {
	display: grid;
	grid-template-columns: 150px 60px 112px minmax(0, 1fr);
	gap: var(--p-spacing-md);
	align-items: center;
	justify-items: start;
	padding-block: var(--p-spacing-lg);
	overflow-wrap: anywhere;
	font: var(--p-font-body);
}

li + li {
	border-top: 1px solid var(--p-border);
}

li:first-child {
	padding-top: 0;
}

li:last-child {
	padding-bottom: 0;
}

time {
	font: var(--p-font-code);
}

.empty {
	display: grid;
	justify-items: center;
	gap: var(--p-spacing-lg);
	padding-block: var(--p-spacing-2xl);
}

.empty p {
	margin: 0;
}
@media (width < 768px) {
	.filters {
		width: 100%;
	}
	li {
		grid-template-columns: auto 1fr;
		gap: var(--p-spacing-sm) var(--p-spacing-md);
	}
	time {
		grid-column: 1/-1;
	}
	.message {
		grid-column: 1/-1;
	}
}

@media (width < 480px) {
	.filters {
		grid-template-columns: minmax(0, 1fr);
	}
}

@media (width < 768px), (pointer: coarse) {
	.filters :deep(input),
	.filters :deep(select) {
		font: var(--p-font-reading);
	}
	.filters :deep(.p-input-group),
	.filters :deep(select),
	.empty button {
		min-height: var(--p-size-touch);
	}
}
</style>
