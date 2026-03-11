<script lang="ts">
	import confetti from 'canvas-confetti';

	let {
		href,
		label,
		glow = true,
		trackingId = ''
	} = $props<{ href: string; label: string; glow?: boolean; trackingId?: string }>();

	let ripple = $state({ show: false, x: 0, y: 0 });

	function clickHandler(event: MouseEvent) {
		const target = event.currentTarget as HTMLElement;
		const rect = target.getBoundingClientRect();
		ripple = { show: true, x: event.clientX - rect.left, y: event.clientY - rect.top };
		setTimeout(() => {
			ripple.show = false;
		}, 420);

		confetti({
			particleCount: 28,
			spread: 68,
			origin: {
				x: event.clientX / window.innerWidth,
				y: event.clientY / window.innerHeight
			}
		});

		const payload = {
			label,
			href,
			trackingId: trackingId || label
		};
		window.dispatchEvent(new CustomEvent('cta-click', { detail: payload }));
		const dataLayer = (window as { dataLayer?: unknown[] }).dataLayer;
		dataLayer?.push({
			event: 'cta_click',
			...payload
		});
	}
</script>

<a
	href={href}
	target="_blank"
	rel="noreferrer"
	onclick={clickHandler}
	class={`neon-btn relative overflow-hidden ${glow ? 'animate-pulse' : ''}`}
>
	<span>{label}</span>
	<span aria-hidden="true">↗</span>

	{#if ripple.show}
		<span
			class="pointer-events-none absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 animate-[ping_0.45s_ease-out_1] rounded-full bg-dev-neon/40"
			style={`left:${ripple.x}px; top:${ripple.y}px;`}
		></span>
	{/if}
</a>
