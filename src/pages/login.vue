<script setup lang="ts">
import { PButton, PCheckbox, PForm, PFormItem, PIcon, PInput } from '@puniyu/design/vue'
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

import EntryPanel from '@/components/entry/EntryPanel.vue'
import { APP_NAME } from '@/config'
import { login, logout } from '@/stores/session'
import type { LoginInput } from '@/types/login'

const model = reactive<LoginInput>({ username: '', password: '', remember: false })
const router = useRouter()
const showPassword = ref(false)
const pending = ref(false)
const error = ref('')

async function submit() {
	if (pending.value) return
	pending.value = true
	error.value = ''
	try {
		const result = await login(model)
		if (!result.success) {
			error.value = result.message
			return
		}
		showPassword.value = false
		model.password = ''
		const failure = await router.replace({ name: 'dashboard' })
		if (failure) {
			logout()
			error.value = '页面加载失败，请重试。'
		}
	} catch {
		logout()
		error.value = '登录失败，请重试。'
	} finally {
		pending.value = false
	}
}
</script>

<template>
	<EntryPanel class="login-panel">
		<div class="login">
			<h1>
				欢迎回来<svg viewBox="0 0 30 28" fill="currentColor" aria-hidden="true">
					<path
						d="M4 16C2 9 3 1 7 2S8 11 4 16M10 18C13 10 22 4 24 8S17 16 10 18M13 23C19 20 28 20 28 24S19 26 13 23"
					/>
				</svg>
			</h1>
			<div class="credentials">
				<p>登录你的 {{ APP_NAME }} 账号</p>
				<PForm :model @submit="submit" @input="error = ''">
					<PFormItem v-slot="{ field }" name="username" label="用户名" required>
						<PInput
							v-model="model.username"
							v-bind="field"
							:disabled="pending"
							size="lg"
							autocomplete="username"
							placeholder="请输入用户名"
						>
							<template #prefix>
								<PIcon>
									<circle cx="12" cy="8" r="4" />
									<path d="M4.5 21a7.5 6.5 0 0 1 15 0" />
								</PIcon>
							</template>
						</PInput>
					</PFormItem>
					<PFormItem v-slot="{ field }" name="password" label="密码" required>
						<PInput
							v-model="model.password"
							v-bind="field"
							:disabled="pending"
							size="lg"
							:type="showPassword ? 'text' : 'password'"
							autocomplete="current-password"
							placeholder="请输入密码"
						>
							<template #prefix>
								<PIcon>
									<rect x="4.5" y="10" width="15" height="11" rx="3" />
									<path d="M8 10V7a4 4 0 1 1 8 0v3M12 15v2" />
								</PIcon>
							</template>

							<template #suffix>
								<button
									class="visibility"
									type="button"
									:disabled="pending"
									:aria-label="showPassword ? '隐藏密码' : '显示密码'"
									@click="showPassword = !showPassword"
								>
									<PIcon>
										<path d="M2 12Q12 -3 22 12Q12 27 2 12Z" />
										<circle cx="12" cy="12" r="3" />
										<path v-if="showPassword" d="M3 3L21 21" />
									</PIcon>
								</button>
							</template>
						</PInput>
					</PFormItem>
					<div class="options">
						<PCheckbox v-model="model.remember" :disabled="pending">记住我</PCheckbox>
						<Transition name="feedback"
							><span v-if="error" class="feedback" role="alert">{{ error }}</span></Transition
						>
					</div>
					<PButton class="cta" type="submit" size="lg" :loading="pending"
						>{{ pending ? '登录中…' : '登录' }}<PIcon v-if="!pending" name="arrow"
					/></PButton>
				</PForm>
			</div>
		</div>
	</EntryPanel>
</template>

<style scoped>
h1 {
	display: flex;
	align-items: flex-start;
	gap: 6px;
}
h1 svg {
	width: 28px;
	color: #fa8bb2;
	margin-top: -4px;
}
p {
	margin: 8px 0 28px;
	color: var(--p-foreground-secondary);
}
.options {
	display: flex;
	align-items: center;
	justify-content: space-between;
	flex-wrap: wrap;
	column-gap: 8px;
	margin-block: -8px -4px;
}
.feedback {
	color: var(--p-danger-foreground);
	font: var(--p-font-caption);
}
.login :deep(.p-form) {
	gap: 18px;
}
.login :deep(.p-form-item) {
	display: grid;
	grid-template-columns: auto minmax(0, 1fr);
	align-items: center;
	gap: 8px;
}
.login :deep(.p-form-item > label > span[aria-hidden='true']) {
	display: none;
}
.login :deep(.p-form-item > label) {
	color: var(--ink);
}
.login :deep(.p-form-item-description[data-error='true']) {
	grid-area: 1 / 2;
	justify-self: end;
	padding-block: 0;
}
.login :deep(.p-input-group) {
	grid-column: 1 / -1;
	grid-row: 2;
	min-height: 50px;
	border-radius: 14px;
	padding-inline: 15px;
	gap: 11px;
	border-color: light-dark(#e5d8df, #644e60);
	background: light-dark(#fffbfc, #352836);
}
.login :deep(.p-input-group:focus-within) {
	border-color: #eb83ac;
	box-shadow: 0 0 0 4px #ee80ae24;
	--p-focus: #ed8ab1aa;
}
.login :deep(.p-checkbox) {
	min-height: var(--p-size-touch);
}
.visibility {
	display: flex;
	align-items: center;
	justify-content: center;
	min-height: var(--p-size-touch);
	padding: 0;
	border: none;
	border-radius: 10px;
	background: transparent;
	cursor: pointer;
	width: var(--p-size-touch);
	margin-right: -12px;
	color: var(--p-foreground-secondary);
}
.visibility:disabled {
	cursor: default;
	opacity: 0.55;
}
@media (hover: hover) {
	.visibility:enabled:hover {
		color: var(--rose);
		background: var(--p-surface-hover);
	}
}
@media (width < 768px), (pointer: coarse) {
	.login :deep(.p-input) {
		font: var(--p-font-reading);
	}
}
@media (width < 768px) {
	p {
		margin: 6px 0 22px;
	}
}
@media (height <= 740px) {
	p {
		margin: 4px 0 14px;
	}
	.login :deep(.p-form) {
		gap: 12px;
	}
	.login :deep(.p-form-item) {
		gap: 5px;
	}
	.login :deep(.p-input-group) {
		min-height: 48px;
	}
}
@media (width >= 540px) and (height <= 500px) {
	p {
		margin: var(--p-spacing-xs) 0 var(--p-spacing-sm);
	}
	.login :deep(.p-form) {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--p-spacing-sm) var(--p-spacing-md);
	}
	.login :deep(.p-form-item) {
		gap: var(--p-spacing-xs);
	}
	.login :deep(.p-input-group) {
		padding-inline: var(--p-spacing-md);
		gap: var(--p-spacing-xs);
	}
	.login :deep(.p-input-group > span:first-child) {
		display: none;
	}
	.options {
		align-content: center;
		margin-block: calc(-1 * var(--p-spacing-sm));
	}
}
@media (prefers-reduced-motion: no-preference) {
	.login-panel :deep(.art) {
		overflow: visible;
	}
	.login-panel :deep(.art img) {
		animation: float 2.4s var(--p-easing-normal) 2;
	}
	h1,
	.credentials {
		animation: enter var(--p-transition-overlay);
	}
	.feedback-enter-active,
	.feedback-leave-active {
		transition:
			opacity var(--p-transition-normal),
			transform var(--p-transition-normal);
	}
	.feedback-enter-from,
	.feedback-leave-to {
		opacity: 0;
		transform: translateY(4px);
	}
	.login :deep(.p-form-item-description[data-error='true']) {
		animation: enter var(--p-transition-fast);
	}
}
@keyframes enter {
	from {
		pointer-events: none;
		opacity: 0;
		transform: translateY(8px);
	}
}
@keyframes float {
	50% {
		transform: translateY(-4px);
	}
}
</style>
