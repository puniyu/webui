import { ref, watch } from 'vue'

import type { Theme } from '@/types/theme'

const root = document.documentElement
const initial = root.dataset.theme
export const theme = ref<Theme>(initial === 'light' || initial === 'dark' ? initial : 'system')

watch(theme, (value) => {
	if (value === 'system') delete root.dataset.theme
	else root.dataset.theme = value

	try {
		if (value === 'system') localStorage.removeItem('puniyu-theme')
		else localStorage.setItem('puniyu-theme', value)
	} catch {}
})
