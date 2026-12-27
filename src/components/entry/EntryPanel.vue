<script setup lang="ts">
import logo from '@/assets/images/logo.png'
</script>

<template>
	<main class="entry">
		<div class="panel">
			<div class="art">
				<img :src="logo" alt="" />
			</div>
			<section>
				<slot />
			</section>
		</div>
	</main>
</template>

<style scoped>
.entry {
	--ink: light-dark(#392536, #ffedf6);
	--rose: light-dark(#ae426c, #ffaccd);
	--surface: light-dark(#fffdfc, #2a202c);
	height: 100vh;
	height: 100dvh;
	min-height: min-content;
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	grid-template-rows: minmax(
			calc(var(--entry-gutter) + 66px + env(safe-area-inset-top)),
			1fr
		) auto minmax(calc(var(--entry-gutter) + env(safe-area-inset-bottom)), 1fr);
	padding-inline: max(var(--entry-gutter), env(safe-area-inset-left))
		max(var(--entry-gutter), env(safe-area-inset-right));
	background:
		radial-gradient(ellipse at top left, light-dark(#ffdae7, #482538), transparent 62%),
		radial-gradient(ellipse at bottom right, light-dark(#eae1ff, #34243e), transparent 60%),
		light-dark(#fff8f4, #1c151f);
	color: var(--ink);
}
.panel {
	--gap: clamp(40px, 4.5vw, 60px);
	grid-row: 2;
	display: flex;
	align-items: center;
	gap: var(--gap);
	max-width: 100%;
	padding: var(--p-spacing-lg) var(--gap) var(--p-spacing-lg) var(--p-spacing-lg);
	border-radius: 40px;
	justify-self: center;
	background: var(--surface);
	box-shadow:
		0 0 0 1px light-dark(#a1497014, #ffd2e51a),
		0 24px 72px light-dark(#9f42681c, #10071252);
}
.art {
	position: relative;
	overflow: hidden;
	border-radius: 24px;
	width: min(40.5vw, clamp(360px, 60vh, 500px));
	aspect-ratio: 1;
}
.art img {
	position: absolute;
	width: 100%;
	height: 100%;
	object-fit: contain;
}
section {
	width: 380px;
	padding-block: var(--p-spacing-lg);
	min-width: 0;
}
.entry :deep(h1) {
	font: var(--p-font-title);
	letter-spacing: var(--p-tracking-title);
}
@media (width < 768px), (width >= 540px) and (height <= 500px) {
	.entry :deep(h1) {
		font: var(--p-font-page);
		letter-spacing: var(--p-tracking-page);
	}
}
.entry :deep(.cta) {
	width: 100%;
	min-height: 52px;
	border-radius: 14px;
	--hover: linear-gradient(105deg, #ffb6ce, #ff99bd);
	--active: #f28cb1;
	background: linear-gradient(105deg, #ffaac6, #fa88af);
	color: #48182f;
	box-shadow: 0 7px 18px #eb60932e;
	gap: 10px;
}
@media (prefers-reduced-motion: no-preference) {
	.entry :deep(.cta) {
		transition: transform var(--p-transition-fast);
	}
	.entry :deep(.cta:enabled:active) {
		transform: translateY(1px);
	}
}
@media (768px <= width < 1024px) {
	.panel {
		--gap: var(--p-spacing-xl);
	}
	.art {
		width: min(36vw, 380px);
	}
}
@media (width < 768px) {
	.panel {
		display: block;
		width: min(100%, 452px);
		padding: 10px;
		border-radius: 30px;
	}
	.art {
		width: 100%;
		aspect-ratio: auto;
		height: clamp(140px, 36vh - 90px, 260px);
		height: clamp(140px, 36dvh - 90px, 260px);
		border-radius: 20px;
	}
	section {
		width: auto;
		padding: var(--p-spacing-xl) clamp(12px, 4vw, 18px) var(--p-spacing-lg);
	}
}
@media (height <= 740px) {
	section {
		padding-block: var(--p-spacing-lg) var(--p-spacing-sm);
	}
	.entry :deep(.cta) {
		min-height: var(--p-spacing-4xl);
	}
}
@media (width >= 540px) and (height <= 500px) {
	.panel {
		display: grid;
		grid-template-columns: min(30vw, 60vh, 240px) minmax(0, 1fr);
		gap: var(--p-spacing-lg);
		width: min(100%, 610px);
		padding: var(--p-spacing-md);
		border-radius: 30px;
	}
	@supports (height: 1dvh) {
		.panel {
			grid-template-columns: min(30vw, 60dvh, 240px) minmax(0, 1fr);
		}
	}
	.login-panel .panel {
		grid-template-columns: min(22vw, 180px) minmax(0, 1fr);
		width: min(100%, 680px);
	}
	.login-panel section {
		min-height: 194px;
		display: grid;
	}
	.art {
		width: 100%;
		height: auto;
		aspect-ratio: 1;
	}
	section {
		width: auto;
		padding: 0;
	}
	.compact section {
		text-align: center;
	}
}
</style>
