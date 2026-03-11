<script lang="ts">
	import { onMount } from 'svelte';
	import type { Book } from '$lib/data/books';
	import NeonButton from '$lib/components/NeonButton.svelte';
	import { getLocalizedPriceData } from '$lib/utils/pricing';

	let { book, index = 0 } = $props<{ book: Book; index?: number }>();
	let card: HTMLElement | undefined;
	let transform = $state('perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)');
	let localizedPrice = $state('$0.99');

	onMount(() => {
		localizedPrice = getLocalizedPriceData(0.99, navigator.language).formatted;
	});

	function onMove(event: PointerEvent) {
		if (!card) return;
		const rect = card.getBoundingClientRect();
		const x = (event.clientX - rect.left) / rect.width;
		const y = (event.clientY - rect.top) / rect.height;
		const rotateY = (x - 0.5) * 12;
		const rotateX = (0.5 - y) * 12;
		transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
	}

	function onLeave() {
		transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
	}
</script>

<article
	bind:this={card}
	class="group panel h-full p-5 transition-transform duration-300"
	onpointermove={onMove}
	onpointerleave={onLeave}
	style={`transform:${transform}`}
>
	<p class="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-dev-neon/80">Book {index + 1}</p>
	<h3 class="glitch-title section-title mb-3 text-[clamp(1.15rem,1.02rem+0.8vw,1.8rem)]" data-text={book.title}>
		{book.title}
	</h3>
	<p class="mb-3 text-[clamp(1rem,0.94rem+0.4vw,1.25rem)] font-semibold text-dev-accent">{book.subtitle}</p>
	<p class="mb-4 text-dev-muted">{book.description}</p>

	<ul class="mb-5 space-y-2 text-sm text-dev-muted">
		{#each book.highlights as highlight}
			<li class="flex items-start gap-2">
				<span class="inline-block size-4 text-dev-neon">✓</span>
				<span>{highlight}</span>
			</li>
		{/each}
	</ul>

	<div class="mt-auto flex items-center justify-between gap-3">
		<div>
			<p class="text-xs uppercase tracking-[0.16em] text-dev-muted">Kindle Price</p>
			<p class="text-2xl font-bold text-dev-neon">{localizedPrice}</p>
		</div>
		<div class="flex flex-col items-end gap-2">
			<a href={book.localPath} class="text-xs text-dev-accent hover:text-dev-neon hover:underline">View details</a>
			<NeonButton href={book.link} label="Buy on Amazon" glow={false} />
		</div>
	</div>
</article>
