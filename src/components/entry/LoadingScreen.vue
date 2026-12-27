<script setup lang="ts">
import { PProgress } from '@puniyu/design/vue'
import { useRouter } from 'vue-router'

import { APP_NAME } from '@/config'

import EntryPanel from './EntryPanel.vue'

const router = useRouter()
const isNotFound = router.resolve(router.options.history.location).name === 'not-found'
</script>

<template>
	<EntryPanel class="compact" :class="{ 'login-panel': !isNotFound }">
		<div class="loading" :class="{ 'not-found': isNotFound }">
			<h1>{{ APP_NAME }}</h1>
			<svg
				viewBox="0 0 160 80"
				fill="var(--surface)"
				stroke="currentColor"
				stroke-width="4"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path
					d="M42 68Q34 60 39 39L43 9Q44 4 49 8L66 21Q80 17 94 21L111 8Q116 4 117 9L121 39Q126 60 118 68Z"
				/>
				<path
					fill="none"
					stroke-width="3"
					d="M56 42q5 7 10 0M94 42q5 7 10 0M74 52q3 5 6 0 3 5 6 0M46 51l-16-3M46 57l-15 3M114 51l16-3M114 57l15 3"
				/>
				<path
					fill="currentColor"
					stroke="none"
					d="M19 20q1 10 9 11-8 1-9 11-1-10-9-11 8-1 9-11M140 9q1 7 7 8-6 1-7 8-1-7-7-8 6-1 7-8"
				/>
				<rect x="45" y="60" width="21" height="17" rx="8.5" />
				<rect x="94" y="60" width="21" height="17" rx="8.5" />
			</svg>
			<PProgress class="progress" indeterminate label="正在加载…" />
		</div>
	</EntryPanel>
</template>

<style scoped>
.loading {
	min-height: 390px;
	display: grid;
	justify-items: center;
	align-content: center;
	color: var(--rose);
}
.not-found {
	min-height: 287px;
}
h1 {
	color: var(--ink);
	margin-bottom: var(--p-spacing-2xl);
}
svg {
	width: 160px;
	margin-bottom: -12px;
	z-index: 1;
}
.progress {
	display: grid;
	width: min(100%, 264px);
	gap: 20px;
	text-align: center;
	color: var(--p-foreground-secondary);
	--p-focus: var(--rose);
	--p-surface-muted: light-dark(#f4e3e8, #483444);
}
.progress :deep(.p-progress-track) {
	box-shadow: none;
}
@media (width < 768px) {
	.loading {
		min-height: 375px;
	}
	.not-found {
		min-height: 238px;

		@media (height <= 740px) {
			min-height: 234px;
		}
	}
}
@media (height <= 740px) {
	.loading:where(:not(.not-found)) {
		min-height: 336px;
	}
}
@media (width >= 540px) and (height <= 500px) {
	.loading {
		min-height: 0;
	}
	h1 {
		margin-bottom: 12px;
	}
	svg {
		width: 124px;
		margin-bottom: -9px;
	}
	.progress {
		gap: 12px;
	}
}
</style>
