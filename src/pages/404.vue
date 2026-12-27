<script setup lang="ts">
import { PButton, PIcon } from '@puniyu/design/vue'
import { useRouter } from 'vue-router'

import EntryPanel from '@/components/entry/EntryPanel.vue'
import { isLoggedIn } from '@/stores/session'

const router = useRouter()
const signedIn = isLoggedIn()
</script>

<template>
	<EntryPanel class="compact">
		<svg
			class="code"
			viewBox="0 0 236 96"
			fill="none"
			stroke="currentColor"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<path stroke-width="16" d="M40 14 9 62H60M49 40V82M207 14 176 62H227M216 40V82" />
			<path
				stroke-width="12"
				d="M82 49 85 13Q85 7 90 11L105 22Q118 18 131 22L146 11Q151 7 151 13L154 49C158 99 78 99 82 49Z"
			/>
			<path stroke-width="5" d="M105 46v4M131 46v4" />
			<path stroke-width="3" d="M112 57q3 6 6 0 3 6 6 0M94 54l4 1M138 55l4-1" />
		</svg>
		<h1 aria-label="404 页面未找到">页面未找到</h1>
		<p>链接可能有误，或页面已被移除。</p>
		<PButton
			class="cta"
			size="lg"
			@click="router.replace({ name: signedIn ? 'dashboard' : 'login' })"
			><PIcon><path d="M20 12H4m7-7-7 7 7 7" /></PIcon
			>{{ signedIn ? '返回控制台' : '返回登录页' }}</PButton
		>
	</EntryPanel>
</template>

<style scoped>
.code {
	display: block;
	width: 236px;
	color: var(--rose);
	margin-bottom: var(--p-spacing-2xl);
}
p {
	color: var(--p-foreground-secondary);
	margin: 10px 0 36px;
}
@media (width < 768px) {
	.code {
		width: min(100%, 208px);
		margin: 0 auto 18px;
	}
	h1,
	p {
		text-align: center;
	}
	p {
		margin: 6px 0 24px;
	}
}
@media (width >= 540px) and (height <= 500px) {
	.code {
		width: clamp(105px, 30vh, 130px);
		width: clamp(105px, 30dvh, 130px);
		margin: 0 auto 8px;
	}
	p {
		margin: 4px 0 12px;
	}
}
</style>
