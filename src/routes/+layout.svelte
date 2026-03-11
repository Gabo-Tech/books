<script lang="ts">
	import 'uno.css';
	import '../app.css';
	import CodeRain from '$lib/components/CodeRain.svelte';
	import { onMount } from 'svelte';

	let { children } = $props();
	let showRain = $state(true);
	let loading = $state(true);

	onMount(() => {
		showRain = true;
		localStorage.removeItem('code-rain-enabled');
		setTimeout(() => {
			loading = false;
		}, 1100);
	});
</script>

<svelte:head>
	<link rel="icon" href="/favicon.ico" sizes="any" />
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
</svelte:head>

<div class="relative min-h-screen overflow-x-clip">
	<CodeRain enabled={showRain} />

	{#if loading}
		<div class="fixed left-0 top-0 z-50 h-1 w-full bg-dev-accent/20">
			<div class="h-full w-full origin-left animate-[grow_1.1s_ease-out_forwards] bg-dev-neon"></div>
		</div>
	{/if}

	<header class="sticky top-0 z-40 border-b border-dev-accent/15 bg-dev-bg/80 backdrop-blur-md">
		<div class="page-wrap flex flex-wrap items-center justify-between gap-3 py-3">
			<a href="#top" class="text-sm font-bold tracking-[0.15em] text-dev-neon">UNDERSTANDING SOFTWARE ENGINEERING</a>
		</div>
	</header>

	<main id="top" class="relative z-10">{@render children()}</main>
</div>

<style>
	@keyframes grow {
		from {
			transform: scaleX(0);
		}
		to {
			transform: scaleX(1);
		}
	}
</style>
