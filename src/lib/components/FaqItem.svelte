<script lang="ts">
	import { initGsap, gsap } from '$lib/utils/gsapInit';

	let { question, answer } = $props<{ question: string; answer: string }>();
	let open = $state(false);
	let body: HTMLDivElement | undefined;

	function toggle() {
		if (!body) return;
		initGsap();
		open = !open;
		gsap.to(body, {
			height: open ? body.scrollHeight : 0,
			duration: 0.35,
			ease: 'power2.out'
		});
	}
</script>

<div class="panel overflow-hidden">
	<button
		type="button"
		class="flex min-h-[52px] w-full items-center justify-between gap-4 px-4 py-3 text-left text-white"
		onclick={toggle}
		aria-expanded={open}
	>
		<span class="font-semibold">{question}</span>
		<span class={`inline-block text-lg transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>⌄</span>
	</button>
	<div bind:this={body} class="h-0 overflow-hidden px-4 pb-4 text-dev-muted">
		{answer}
	</div>
</div>
