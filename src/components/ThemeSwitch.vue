<script setup lang="ts">
import { PIcon } from '@puniyu/design/vue'
import { useId } from 'vue'

import { theme } from '@/stores/theme'
import type { Theme } from '@/types/theme'

const name = useId()
const options = [
	{ id: 'system', label: '跟随系统', path: 'M3 4h18v13H3zM12 17v3m-4 0h8' },
	{
		id: 'light',
		label: '浅色',
		path: 'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
	},
	{ id: 'dark', label: '深色', path: 'M21 14A9 9 0 0 1 10 3a8 8 0 0 0 11 11Z' },
] satisfies { id: Theme; label: string; path: string }[]
</script>

<template>
	<div class="themes" :data-selected="theme" role="radiogroup" aria-label="主题">
		<label v-for="option in options" :key="option.id" :title="option.label">
			<input
				v-model="theme"
				type="radio"
				:name="name"
				:value="option.id"
				:aria-label="option.label"
			/>
			<PIcon><path :d="option.path" /></PIcon>
		</label>
	</div>
</template>

<style scoped>
.themes {
	--target: var(--p-size-md);
	position: relative;
	display: inline-flex;
	padding: 2px;
	border: 1px solid light-dark(#66304d1a, #ffdaed29);
	border-radius: 999px;
	background: light-dark(#fffcfbef, #302632f2);
	box-shadow: 0 2px 8px #49152f08;
}

.themes::before {
	content: '';
	position: absolute;
	width: var(--target);
	height: var(--target);
	border-radius: 50%;
	background: light-dark(#fce0ea, #63384f);
	pointer-events: none;
}

.themes[data-selected='light']::before {
	transform: translateX(100%);
}

.themes[data-selected='dark']::before {
	transform: translateX(200%);
}

label {
	position: relative;
	display: grid;
	place-items: center;
	color: var(--p-foreground-secondary);
}

input,
.p-icon {
	grid-area: 1 / 1;
}

.p-icon {
	pointer-events: none;
	z-index: 1;
}

input {
	appearance: none;
	width: var(--target);
	aspect-ratio: 1;
	margin: 0;
	border: 1px solid transparent;
	border-radius: 50%;
	cursor: pointer;
}

input:hover:not(:checked) {
	background: light-dark(#94335a0d, #ffccdf14);
}

input:checked + .p-icon,
input:hover + .p-icon {
	color: light-dark(#8a3157, #ffd2e4);
}

input:focus-visible {
	outline: 2px solid var(--p-focus);
}

@media (width < 768px) {
	.themes {
		backdrop-filter: blur(12px);
		box-shadow: 0 3px 14px #46122e1f;
	}
}

@media (width < 768px), (pointer: coarse) {
	.themes {
		--target: var(--p-size-touch);
	}
}

@media (prefers-reduced-motion: no-preference) {
	.themes::before {
		transition: transform var(--p-transition-normal);
	}

	input {
		transition: background-color var(--p-transition-fast);
	}
}

@media (forced-colors: active) {
	input:checked {
		border: 2px solid Highlight;
	}
}
</style>
