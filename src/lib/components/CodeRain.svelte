<script lang="ts">
	import { onMount } from 'svelte';

	let { enabled = true } = $props<{ enabled?: boolean }>();

	let canvas = $state<HTMLCanvasElement | undefined>(undefined);
	let raf = 0;

	onMount(() => {
		if (!canvas || !enabled) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let width = 0;
		let height = 0;
		let columns = 0;
		let drops: number[] = [];
		const symbols = '01{}[]<>/*+-=constletfunctionreturn$#@';
		const fontSize = 15;

		const resize = () => {
			if (!canvas) return;
			width = canvas.clientWidth || window.innerWidth;
			height = canvas.clientHeight || window.innerHeight;
			canvas.width = width * devicePixelRatio;
			canvas.height = height * devicePixelRatio;
			ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
			columns = Math.max(1, Math.floor(width / fontSize));
			drops = Array.from({ length: columns }, () => Math.random() * -200);
		};

		const draw = () => {
			ctx.fillStyle = 'rgba(4, 7, 17, 0.14)';
			ctx.fillRect(0, 0, width, height);

			ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;

			for (let i = 0; i < columns; i++) {
				const text = symbols[Math.floor(Math.random() * symbols.length)];
				const x = i * fontSize;
				const y = drops[i] * fontSize;
				ctx.fillStyle = i % 5 === 0 ? 'rgba(83, 247, 197, 0.9)' : 'rgba(140, 255, 170, 0.55)';
				ctx.fillText(text, x, y);

				if (y > height && Math.random() > 0.985) {
					drops[i] = 0;
				} else {
					drops[i] += 0.42;
				}
			}

			raf = requestAnimationFrame(draw);
		};

		resize();
		draw();
		window.addEventListener('resize', resize);

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('resize', resize);
		};
	});
</script>

{#if enabled}
	<canvas bind:this={canvas} class="code-rain h-screen w-screen"></canvas>
{/if}
