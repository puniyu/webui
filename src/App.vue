<script setup lang="ts">
import { RouterView } from 'vue-router'

import LoadingScreen from '@/components/entry/LoadingScreen.vue'
import ThemeSwitch from '@/components/ThemeSwitch.vue'
import { useSessionGuard } from '@/router/guards'

useSessionGuard()
</script>

<template>
	<RouterView v-slot="{ Component, route }">
		<ThemeSwitch v-if="!Component || !route.meta.requiresAuth" class="theme-switch" />
		<component v-if="Component" :is="Component" />
		<LoadingScreen v-else />
	</RouterView>
</template>

<style scoped>
.theme-switch {
	position: absolute;
	top: calc(min(28px, var(--entry-gutter)) + env(safe-area-inset-top));
	right: calc(var(--entry-gutter) + env(safe-area-inset-right));
	z-index: 1;
}
</style>
