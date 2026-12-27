<script setup lang="ts">
import { PButton, PIcon, PTag } from '@puniyu/design/vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'

import logo from '@/assets/images/logo.png'
import ThemeSwitch from '@/components/ThemeSwitch.vue'
import { APP_NAME } from '@/config'
import { dashboardRoutes } from '@/router/dashboard'
import { logout } from '@/stores/session'

const router = useRouter()

function signOut() {
	logout()
	void router.replace({ name: 'login' })
}
</script>

<template>
	<div class="dashboard">
		<header>
			<div class="bar">
				<div class="brand">
					<img :src="logo" :alt="APP_NAME" width="40" height="40" />
					<strong aria-hidden="true">{{ APP_NAME }}</strong>
					<PTag variant="accent">模拟数据</PTag>
				</div>
				<nav aria-label="主要导航">
					<RouterLink
						v-for="item in dashboardRoutes"
						:key="item.name"
						:to="{ name: item.name }"
						exact-active-class="current"
					>
						<PIcon><path :d="item.meta.icon" /></PIcon>{{ item.meta.title }}
					</RouterLink>
				</nav>
				<div class="account">
					<ThemeSwitch />
					<span>admin</span>
					<PButton
						class="logout"
						variant="ghost"
						aria-label="退出登录"
						title="退出登录"
						@click="signOut"
					>
						<PIcon
							><path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M10 12h11m-5-5 5 5-5 5"
						/></PIcon>
						<span>退出</span>
					</PButton>
				</div>
			</div>
		</header>
		<main><RouterView /></main>
	</div>
</template>

<style scoped>
.dashboard {
	--porcelain: light-dark(#fffefd, #302633);
	--line: light-dark(#7134561a, #ffdaed24);
	min-height: 100vh;
	min-height: 100dvh;
	background:
		radial-gradient(ellipse 65% 520px at top left, light-dark(#ffe1eaad, #622b4859), transparent),
		radial-gradient(ellipse 60% 480px at top right, light-dark(#ede5ffbf, #49336866), transparent),
		light-dark(#fcf9f8, #211b24);
}
header,
main {
	padding-inline: max(var(--entry-gutter), env(safe-area-inset-left))
		max(var(--entry-gutter), env(safe-area-inset-right));
}
header {
	padding-top: env(safe-area-inset-top);
	background: var(--porcelain);
	border-bottom: 1px solid var(--line);
	box-shadow: 0 2px 12px #49152f06;
}
.bar,
main :deep(.dashboard-page) {
	max-width: 1160px;
	margin-inline: auto;
}
.bar,
.brand,
nav,
nav a,
.account {
	display: flex;
	align-items: center;
	gap: var(--p-spacing-sm);
	white-space: nowrap;
	font: var(--p-font-label);
}
.bar {
	justify-content: space-between;
	padding-block: var(--p-spacing-lg);
}
.brand strong {
	font: var(--p-font-section);
}
.brand img {
	object-fit: contain;
}
.account > span {
	margin-left: var(--p-spacing-sm);
	padding-left: var(--p-spacing-lg);
	border-left: 1px solid var(--p-border);
}
.logout,
nav a {
	min-height: var(--p-size-touch);
	min-width: var(--p-size-touch);
	padding-inline: var(--p-spacing-md);
}
nav a {
	justify-content: center;
	text-decoration: none;
	color: var(--p-foreground-secondary);
	border-radius: var(--p-radius-lg);
}
nav a:hover,
nav a.current {
	background: var(--p-accent-background);
	color: var(--p-accent-foreground);
}
nav a.current {
	box-shadow: inset 0 0 0 1px var(--line);
}
nav a:focus-visible {
	outline: 2px solid var(--p-focus);
	outline-offset: 2px;
}
main {
	padding-block: var(--p-spacing-2xl) calc(var(--p-spacing-2xl) + env(safe-area-inset-bottom));
}
main :deep(.dashboard-page) {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: var(--p-spacing-xl);
}
main :deep(.page-heading),
main :deep(.card-heading) {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: var(--p-spacing-md);
	flex-wrap: wrap;
}
main :deep(.page-heading h1) {
	font: var(--p-font-title);
	letter-spacing: var(--p-tracking-title);
}
main :deep(.page-heading p) {
	margin-top: var(--p-spacing-xs);
}
main :deep(.page-heading p),
main :deep(.muted) {
	color: var(--p-foreground-secondary);
}
main :deep(.dashboard-card) {
	padding: var(--p-spacing-xl);
	background: var(--porcelain);
	border: 1px solid var(--line);
	border-radius: var(--p-radius-xl);
	box-shadow: 0 5px 20px light-dark(#57233c08, #10081626);
}
main :deep(.card-heading) {
	margin-bottom: var(--p-spacing-lg);
}
main :deep(.card-heading h2) {
	font: var(--p-font-component);
}
main :deep(.resource-grid) {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: var(--p-spacing-lg);
}
main :deep(.resource-heading) {
	display: flex;
	align-items: center;
	gap: var(--p-spacing-md);
	min-width: 0;
}
main :deep(.resource-icon) {
	display: grid;
	place-items: center;
	width: 40px;
	height: 40px;
	flex-shrink: 0;
	border-radius: var(--p-radius-lg);
	color: var(--p-accent-foreground);
	background: var(--p-accent-background);
}
@media (width >= 768px) {
	main :deep(.resource-grid) {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
}
@media (width < 1024px) {
	.bar {
		reading-flow: flex-visual;
		flex-wrap: wrap;
		padding-block: var(--p-spacing-md);
	}
	nav {
		order: 1;
		width: 100%;
	}
	nav a {
		flex: 1;
		padding-inline: 0;
	}
}
@media (width < 768px) {
	main {
		padding-top: var(--p-spacing-xl);
	}
	main :deep(.dashboard-page) {
		gap: var(--p-spacing-lg);
	}
	main :deep(.dashboard-card) {
		padding: var(--p-spacing-lg);
	}
	main :deep(.page-heading h1) {
		font: var(--p-font-page);
		letter-spacing: var(--p-tracking-page);
	}
	.logout {
		padding-inline: 0;
	}
	.logout span {
		display: none;
	}
}
@media (width < 540px) {
	.brand strong,
	.account > span {
		display: none;
	}
	nav {
		gap: var(--p-spacing-xs);
	}
	nav a {
		flex-direction: column;
		gap: var(--p-spacing-xs);
		font: var(--p-font-small-label);
		padding-block: var(--p-spacing-xs);
	}
}
@media (width < 370px) {
	.bar,
	.brand,
	.account {
		gap: var(--p-spacing-xs);
	}
	.brand img {
		width: 28px;
		height: 28px;
	}
	.brand .p-tag {
		padding-inline: var(--p-spacing-xs);
	}
}
@media (prefers-reduced-motion: no-preference) {
	main :deep(.dashboard-page) {
		animation: enter var(--p-transition-overlay);
	}
	@keyframes enter {
		from {
			opacity: 0;
			transform: translateY(6px);
		}
	}
}
</style>
