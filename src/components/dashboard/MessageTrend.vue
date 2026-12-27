<script setup lang="ts">
import { PCard, PSegmented } from '@puniyu/design/vue'
import { computed, ref, watch } from 'vue'

import { weeklyMessages } from '@/stores/dashboard'
const ranges = [
	{ label: '最近 7 天', value: 7 },
	{ label: '最近 3 天', value: 3 },
]
const series = [
	{ key: 'received', label: '接收' },
	{ key: 'sent', label: '发送' },
] as const
const range = ref(7)
const days = computed(() => weeklyMessages.value.slice(-range.value))
const current = ref(range.value - 1)
watch(range, (n) => {
	current.value = n - 1
})
const selected = computed(() => days.value[current.value])
const maximum = computed(
	() =>
		Math.ceil(Math.max(...days.value.flatMap((day) => [day.received, day.sent])) / 4000) * 4000 ||
		4000,
)
function height(value: number) {
	return (value / maximum.value) * 100
}
function path(key: 'received' | 'sent') {
	return (
		'M' +
		days.value
			.map((day, i) => `${(100 * i) / (days.value.length - 1)},${100 - height(day[key])}`)
			.join(' L')
	)
}
</script>
<template>
	<PCard class="dashboard-card trend">
		<div class="card-heading">
			<h2>消息趋势</h2>
			<PSegmented v-model="range" :items="ranges" size="sm" aria-label="消息统计周期" />
		</div>
		<div v-if="selected" class="legend">
			<strong>{{ selected.label }}</strong>
			<div v-for="line in series" :key="line.key" :class="line.key">
				<span>{{ line.label }}</span> <b>{{ selected[line.key].toLocaleString('zh-CN') }}</b>
			</div>
		</div>
		<div class="plot" :class="{ week: range === 7 }" :style="{ '--days': days.length }">
			<div
				v-for="tick in [0, 1, 2, 3, 4]"
				:key="tick"
				class="gridline"
				:style="{ bottom: `${tick * 25}%` }"
			>
				<span>{{ ((tick * maximum) / 4).toLocaleString('zh-CN') }}</span>
			</div>
			<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
				<g v-for="line in series" :key="line.key" :class="line.key">
					<defs>
						<linearGradient :id="line.key" x2="0" y2="1">
							<stop stop-color="var(--ink)" stop-opacity=".2" />
							<stop offset="1" stop-color="var(--ink)" stop-opacity=".01" />
						</linearGradient>
					</defs>
					<path :d="`${path(line.key)} L100,100 H0 Z`" :fill="`url(#${line.key})`" />
					<path
						:d="path(line.key)"
						stroke="var(--ink)"
						stroke-width="2.5"
						stroke-linejoin="round"
						fill="none"
						vector-effect="non-scaling-stroke"
					/>
				</g>
			</svg>
			<button
				v-for="(day, i) in days"
				:key="day.label"
				type="button"
				:aria-label="`${day.label}，接收 ${day.received}，发送 ${day.sent}`"
				:aria-pressed="current === i"
				@pointerenter="current = i"
				@focus="current = i"
				@click="current = i"
			>
				<i
					v-for="line in series"
					:key="line.key"
					:class="line.key"
					:style="{ bottom: `${height(day[line.key])}%` }"
				/>
				<span>{{ day.label }}</span>
			</button>
		</div>
	</PCard>
</template>
<style scoped>
.trend {
	font-variant-numeric: tabular-nums;
}
.card-heading {
	flex-wrap: wrap;
	gap: 8px;
}
.received {
	--ink: light-dark(#e4598a, #ff91b8);
}
.sent {
	--ink: light-dark(#8871d2, #bcabff);
}
.legend {
	display: grid;
	grid-template-columns: 3em 7.5em 7.5em;
	white-space: nowrap;
	align-items: center;
	column-gap: 20px;
	margin: 14px 0 32px;
	font: var(--p-font-label);
	font-variant-numeric: tabular-nums;
}
.legend span::before {
	content: '';
	display: inline-block;
	width: 9px;
	height: 9px;
	background: var(--ink);
	border-radius: 50%;
	margin-right: 6px;
}
.plot {
	position: relative;
	display: flex;
	height: 198px;
	margin: 0 0 34px 52px;
	color: var(--p-foreground-secondary);
	font: var(--p-font-caption);
	font-variant-numeric: tabular-nums;
}
.gridline {
	position: absolute;
	width: 100%;
	border-top: 1px dashed var(--p-border);
}
.gridline span {
	position: absolute;
	right: calc(100% + 8px);
	width: max-content;
	white-space: nowrap;
	transform: translateY(-50%);
}
svg {
	position: absolute;
	inset: 0 calc(50% / var(--days));
	height: 100%;
	width: calc(100% - 100% / var(--days));
	overflow: visible;
}
button {
	position: relative;
	flex: 1;
	min-width: 0;
	padding: 0;
	color: inherit;
	cursor: pointer;
	background: transparent;
	border: none;
	font: inherit;
}
button span {
	position: absolute;
	top: 100%;
	left: 50%;
	transform: translateX(-50%);
	padding-top: 10px;
	white-space: nowrap;
}
button[aria-pressed='true'] {
	color: var(--p-foreground);
	font-weight: 700;
}
button[aria-pressed='true']::before {
	content: '';
	position: absolute;
	inset: 0 auto 0 50%;
	border-left: 1px dashed var(--p-foreground-secondary);
}
i {
	position: absolute;
	left: 50%;
	transform: translate(-50%, 50%);
	width: 7px;
	height: 7px;
	border: 2px solid var(--ink);
	border-radius: 50%;
	background: var(--p-surface);
}
button[aria-pressed='true'] i {
	width: 11px;
	height: 11px;
	background: var(--ink);
	border-color: var(--p-surface);
}
@media (width < 481px) {
	.legend {
		column-gap: 6px;
		font-size: 12px;
	}
	.plot {
		margin-left: 48px;
		margin-right: 6px;
		height: 168px;
	}
	.week button:nth-of-type(even) span {
		display: none;
	}
}
</style>
