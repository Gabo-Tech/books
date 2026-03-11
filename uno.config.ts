import { defineConfig, presetIcons, presetUno } from 'unocss';
import lucide from '@iconify-json/lucide/icons.json';

export default defineConfig({
	presets: [
		presetUno(),
		presetIcons({
			collections: {
				lucide
			},
			warn: true
		})
	],
	theme: {
		breakpoints: {
			sm: '640px',
			md: '768px',
			lg: '1024px',
			xl: '1280px',
			'2xl': '1536px',
			'3xl': '1920px',
			'4xl': '3840px'
		},
		colors: {
			dev: {
				bg: '#040711',
				panel: '#0b1428',
				muted: '#8fa6c7',
				neon: '#53f7c5',
				code: '#9bfcae',
				accent: '#59a3ff'
			}
		}
	},
	shortcuts: {
		'page-wrap': 'mx-auto w-full max-w-[min(96vw,120rem)] px-4 sm:px-6 lg:px-8',
		'neon-btn':
			'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-dev-neon/50 bg-dev-neon/15 px-5 py-3 text-sm font-semibold tracking-wide text-dev-neon transition-all duration-300 hover:-translate-y-0.5 hover:bg-dev-neon/25 hover:shadow-[0_0_25px_rgba(83,247,197,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dev-neon/70 active:translate-y-0',
		'terminal-text': 'font-mono text-[clamp(0.8rem,0.72rem+0.3vw,1rem)] leading-6 tracking-[0.02em] text-dev-code',
		'panel': 'rounded-2xl border border-dev-accent/20 bg-dev-panel/75 backdrop-blur-md',
		'section-title': 'text-[clamp(1.6rem,1.1rem+2.5vw,3.2rem)] font-extrabold tracking-tight text-white',
		'code-rain': 'pointer-events-none fixed inset-0 z-0 opacity-30'
	}
});
