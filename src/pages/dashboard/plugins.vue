<script setup lang="ts">
import { PCard, PIcon, PSwitch } from '@puniyu/design/vue'

import { enabledCount, plugins, setPluginEnabled } from '@/stores/dashboard'

const icons: Record<string, string> = {
	group: 'M12 2 3 6v6q0 6 9 10 9-4 9-10V6z M8 12l3 3 5-6',
	weather: 'M6 19a4 4 0 1 1 1-8 6 6 0 0 1 12 2 3 3 0 0 1 0 6z M3 4l1 1M9 2v2M2 9h1',
	reply: 'M6 4h12q3 0 3 3v8q0 3-3 3H9l-6 4V7q0-3 3-3z M8 9h8M8 13h5',
	schedule: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 7v5l4 2',
	welcome: 'M3 10h18v-4H3z M5 10v11h14V10M12 6v15M12 6C3 6 7-3 12 6c5-9 9 0 0 0',
	stats: 'M3 3v18h18M8 16v-5M13 16V5M18 16V8',
}
</script>

<template>
	<div class="dashboard-page">
		<div class="page-heading">
			<div>
				<h1>插件管理</h1>
				<p>已启用 {{ enabledCount }} / {{ plugins.length }}</p>
			</div>
		</div>
		<div class="resource-grid plugins">
			<PCard v-for="plugin in plugins" :key="plugin.id" class="dashboard-card">
				<div class="card-heading">
					<div class="resource-heading">
						<span class="resource-icon">
							<PIcon size="lg">
								<path :d="icons[plugin.id]" />
							</PIcon>
						</span>
						<div>
							<h2>{{ plugin.name }}</h2>
							<span class="version muted">v{{ plugin.version }}</span>
						</div>
					</div>
					<PSwitch
						:model-value="plugin.enabled"
						:aria-label="plugin.name"
						@update:model-value="setPluginEnabled(plugin, $event)"
					/>
				</div>
				<p class="muted">{{ plugin.description }}</p>
			</PCard>
		</div>
	</div>
</template>

<style scoped>
@media (width >= 1024px) {
	.resource-grid.plugins {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
}

.version {
	font: var(--p-font-code);
}

.dashboard-card p {
	margin: var(--p-spacing-lg) 0 0;
	font: var(--p-font-body);
}

@media (width < 768px), (pointer: coarse) {
	:deep(.p-switch) {
		min-height: var(--p-size-touch);
		min-width: var(--p-size-touch);
	}
}
</style>
