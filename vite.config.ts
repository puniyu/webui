import vue from '@vitejs/plugin-vue'
import viteCompression from 'vite-plugin-compression'
import { vitePluginVersionMark } from 'vite-plugin-version-mark'
import { defineConfig } from 'vite-plus'

export default defineConfig({
	fmt: {
		useTabs: true,
		singleQuote: true,
		semi: false,
		sortImports: { newlinesBetween: true, partitionByComment: true },
		sortPackageJson: { sortScripts: true },
	},
	lint: { plugins: ['unicorn', 'typescript', 'oxc', 'vue'], categories: { correctness: 'warn' } },
	optimizeDeps: { exclude: ['@puniyu/design'] },
	resolve: { tsconfigPaths: true },
	server: {
		port: 10722,
		host: '0.0.0.0',
	},
	plugins: [
		vue(),
		viteCompression({
			algorithm: 'brotliCompress',
			ext: '.br',
			threshold: 10240,
			verbose: true,
			deleteOriginFile: false,
		}),
		vitePluginVersionMark({
			ifLog: false,
		}),
	],
	build: {
		target: ['chrome107'],
		outDir: 'dist',
		cssCodeSplit: true,
		chunkSizeWarningLimit: 1000,
		rolldownOptions: {
			output: {
				chunkFileNames: 'assets/js/[name]-[hash].js',
				entryFileNames: 'assets/js/entry-[hash].js',
				assetFileNames: (assetInfo) => {
					const info = assetInfo.names[0] || ''
					const extType = info.split('.').pop() || 'misc'
					if (/\.(png|jpe?g|gif|svg|webp|avif)$/i.test(info)) {
						return 'assets/images/[name]-[hash][extname]'
					}
					if (/\.(woff2?|eot|ttf|otf)$/i.test(info)) {
						return 'assets/fonts/[name]-[hash][extname]'
					}
					return `assets/${extType}/[name]-[hash][extname]`
				},
			},
		},
	},
})
