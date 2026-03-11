<script lang="ts">
	import { onMount } from 'svelte';
	import { initGsap, gsap } from '$lib/utils/gsapInit';

	let {
		header = 'developer@kindle:~$ launch-series',
		lines = [
			"$ npm run master:software-engineering",
			"> Loading Volume 1: hardware-software interaction...",
			"> Loading Volume 2: functionalities...",
			"> Loading Volume 3: programming...",
			"> Success: deep system thinking unlocked"
		]
	} = $props<{ header?: string; lines?: string[] }>();

	let lineNodes: HTMLSpanElement[] = [];
	let input = $state('');
	let reveal = $state('');

	const playfulReplies = [
		'Great command. Unfortunately the real solution is still: buy the books and level up.',
		'Compiler says: confidence not found. Recommended fix: read all 3 volumes.',
		'Nice try. The shortcut is called practical fundamentals, and it costs about a coffee.',
		'You can keep typing commands, or type less and ship more with these books.',
		'Terminal verdict: skill issue detected. Prescription: Volume 1, then 2, then 3.'
	];

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			lineNodes.forEach((node, index) => {
				node.textContent = lines[index];
			});
			return;
		}
		initGsap();
		const tl = gsap.timeline({ defaults: { ease: 'none' } });
		lineNodes.forEach((node, index) => {
			tl.fromTo(node, { text: '' }, { text: lines[index], duration: Math.max(0.8, lines[index].length * 0.03) }, index === 0 ? 0.2 : '>-0.1');
		});
	});

	function onCommand(e: KeyboardEvent) {
		if (e.key !== 'Enter') return;
		const cmd = input.trim().toLowerCase();
		if (!cmd) {
			reveal = "Empty command received. Even the terminal thinks you should buy the books.";
		} else if (cmd === 'help') {
			reveal = "Help loaded: Step 1) buy the books. Step 2) become dangerous. Step 3) pretend it was always easy.";
		} else {
			const pick = playfulReplies[Math.floor(Math.random() * playfulReplies.length)];
			reveal = `> ${cmd}\n${pick}`;
		}
		input = '';
	}
</script>

<div class="panel w-full p-4 sm:p-5">
	<div class="mb-3 flex items-center justify-between gap-4 border-b border-dev-accent/20 pb-2">
		<p class="terminal-text text-dev-neon">{header}</p>
		<span class="h-3 w-3 rounded-full bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.9)]"></span>
	</div>

	<pre class="terminal-text min-h-[180px] overflow-x-auto whitespace-pre-wrap">
{#each lines as _, i}
<span bind:this={lineNodes[i]}></span>

{/each}
<div>
	<span class="text-dev-neon">$</span>
	<input
		class="ml-2 w-[min(100%,24rem)] bg-transparent text-dev-code outline-none"
		bind:value={input}
		onkeydown={onCommand}
		placeholder="type 'help' and hit enter"
		aria-label="Terminal command input"
	/>
	<span class="cursor-blink text-dev-code">|</span>
</div>
{#if reveal}
<div class="pt-2 text-dev-neon">{reveal}</div>
{/if}
	</pre>
</div>
