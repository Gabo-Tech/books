<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import BookCard from '$lib/components/BookCard.svelte';
	import FaqItem from '$lib/components/FaqItem.svelte';
	import NeonButton from '$lib/components/NeonButton.svelte';
	import TerminalTyping from '$lib/components/TerminalTyping.svelte';
	import { books } from '$lib/data/books';
	import { gsap, initGsap, ScrollTrigger, SplitText } from '$lib/utils/gsapInit';
	import { getLocalizedPriceData } from '$lib/utils/pricing';

	const siteUrl = 'https://understanding-software-engineering.vercel.app';
	const canonical = `${siteUrl}/`;
	const amazonAuthorLink = 'https://www.amazon.com/s?k=Gabriel+Clemente';

	const faqs = [
		{
			q: 'Who is this series for?',
			a: 'It is ideal for self-taught developers, CS students, junior engineers, and career switchers who want practical clarity without unnecessary theory overload.'
		},
		{
			q: 'Is this beginner-friendly?',
			a: 'Yes. The flow starts with core foundations and builds toward practical engineering decisions used in real software projects.'
		},
		{
			q: 'Do I need all 3 volumes?',
			a: 'Each book works on its own, but together they give you the full path from low-level understanding to feature design and production coding.'
		},
		{
			q: 'How long does each volume take to read?',
			a: 'Most readers can finish a volume in a few focused sessions. The writing is concise so you can apply ideas quickly.'
		},
		{
			q: 'How fast do I get access?',
			a: 'Instant Kindle delivery after purchase on Amazon. You can read on Kindle devices, phones, tablets, and desktop Kindle apps.'
		}
	];

	const testimonialQuotes = [
		'"Finally, software engineering explained like a builder, not a textbook."',
		'"I used the mental models immediately in my debugging and architecture work."',
		'"For $0.99, each volume delivers more practical clarity than most long courses."'
	];

	const codeSnippet = `// If you can explain it simply, you understand it.\nconst hashTable = [bucket0, bucket1, bucket2]\nconst bucket = hash(key)\nreturn hashTable[bucket].find((pair) => pair.key === key)`;

	let heroCode: HTMLParagraphElement | undefined;
	let heroHeadline: HTMLHeadingElement | undefined;
	let quoteNode: HTMLParagraphElement | undefined;
	let copied = $state(false);
	let localizedEach = $state('$0.99');
	let bundleOffer = $state('3 volumes • $2.97 total');
	let localizedCta = $state('Start with Volume 1 - $0.99');
	let reduceMotion = $state(false);

	let quoteTicker: ReturnType<typeof setInterval> | undefined;

	onMount(() => {
		initGsap();
		reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const each = getLocalizedPriceData(0.99, navigator.language);
		const bundle = getLocalizedPriceData(2.97, navigator.language);
		localizedEach = each.formatted;
		bundleOffer = `3 volumes • ${bundle.formatted} total`;
		localizedCta = `Start with Volume 1 - ${localizedEach}`;

		if (heroCode && !reduceMotion) {
			gsap.fromTo(
				heroCode,
				{ text: '' },
				{
					text: "console.log('Master Software Engineering in 3 Volumes')",
					duration: 2.4,
					ease: 'none'
				}
			);
		}

		if (heroHeadline && !reduceMotion) {
			const split = new SplitText(heroHeadline, { type: 'chars,words' });
			gsap.from(split.chars, {
				y: 30,
				opacity: 0,
				duration: 0.6,
				stagger: 0.02,
				delay: 0.25,
				ease: 'power2.out'
			});
		}

		if (!reduceMotion) {
			gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
				gsap.fromTo(
					element,
					{ opacity: 0, y: 28 },
					{
						opacity: 1,
						y: 0,
						duration: 0.7,
						ease: 'power2.out',
						scrollTrigger: {
							trigger: element,
							start: 'top 88%'
						}
					}
				);
			});
		}

		let quoteIndex = 0;
		if (reduceMotion) return;
		quoteTicker = setInterval(() => {
			if (!quoteNode) return;
			quoteIndex = (quoteIndex + 1) % testimonialQuotes.length;
			gsap.to(quoteNode, {
				opacity: 0,
				y: -10,
				duration: 0.25,
				onComplete: () => {
					if (!quoteNode) return;
					quoteNode.textContent = testimonialQuotes[quoteIndex];
					gsap.to(quoteNode, { opacity: 1, y: 0, duration: 0.35 });
				}
			});
		}, 3200);

	});

	onDestroy(() => {
		quoteTicker && clearInterval(quoteTicker);
		ScrollTrigger.getAll().forEach((instance) => instance.kill());
	});

	async function copyCode() {
		await navigator.clipboard.writeText(codeSnippet);
		copied = true;
		setTimeout(() => {
			copied = false;
		}, 1400);
	}

	const jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Person',
				'@id': `${siteUrl}/#author`,
				name: 'Gabriel Clemente',
				url: canonical,
				sameAs: ['https://x.com/GABRIELxCxR', amazonAuthorLink],
				description: 'Software engineering author focused on practical, beginner-friendly explanations.'
			},
			{
				'@type': 'WebSite',
				'@id': `${siteUrl}/#website`,
				url: canonical,
				name: 'Understanding Software Engineering',
				inLanguage: 'en-US',
				author: {
					'@id': `${siteUrl}/#author`
				}
			},
			{
				'@type': 'ItemList',
				name: 'Understanding Software Engineering Kindle Series',
				itemListElement: books.map((book, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					url: book.link,
					name: book.fullTitle
				}))
			},
			...books.map((book) => ({
				'@type': 'Book',
				'@id': `${siteUrl}${book.localPath}#book`,
				name: book.fullTitle,
				url: `${siteUrl}${book.localPath}`,
				sku: book.asin,
				inLanguage: 'en-US',
				author: {
					'@id': `${siteUrl}/#author`
				},
				offers: {
					'@type': 'Offer',
					price: '0.99',
					priceCurrency: 'USD',
					availability: 'https://schema.org/InStock',
					url: book.link
				}
			})),
			{
				'@type': 'FAQPage',
				mainEntity: faqs.map((item) => ({
					'@type': 'Question',
					name: item.q,
					acceptedAnswer: {
						'@type': 'Answer',
						text: item.a
					}
				}))
			}
		]
	};
</script>

<svelte:head>
	<title>Understanding Software Engineering | 3 Kindle Volumes at $0.99</title>
	<meta
		name="description"
		content="Stop overcomplicating software engineering. Learn hardware-software interaction, feature design, and programming fundamentals in plain English. 3 Kindle volumes by Gabriel Clemente, $0.99 each."
	/>
	<meta name="keywords" content="software engineering books, kindle software books, gabriel clemente, programming books" />
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href={canonical} />

	<meta property="og:type" content="website" />
	<meta property="og:title" content="Understanding Software Engineering | $0.99 Kindle Volumes" />
	<meta
		property="og:description"
		content="A practical 3-volume Kindle series for developers who want to think clearly, code better, and ship faster."
	/>
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content="/og-cover.svg" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Understanding Software Engineering by Gabriel Clemente" />
	<meta
		name="twitter:description"
		content="Practical software engineering explained clearly. 3 concise Kindle volumes at $0.99 each."
	/>
	<meta name="twitter:image" content="/og-cover.svg" />

	<script type="application/ld+json">
		{JSON.stringify(jsonLd)}
	</script>
</svelte:head>

<div class="page-wrap space-y-18 pb-16 pt-10 sm:pt-16 lg:pt-20 3xl:max-w-[170rem]">
	<section class="reveal grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
		<div class="space-y-5">
			<p class="text-xs font-semibold uppercase tracking-[0.2em] text-dev-accent">For self-taught devs, students, and builders</p>
			<p bind:this={heroCode} class="terminal-text break-all text-[clamp(0.8rem,0.74rem+0.32vw,1.1rem)] text-dev-neon"></p>
			<h1 bind:this={heroHeadline} class="section-title max-w-[20ch]">
				Stop overcomplicating Software Engineering
				<span class="block text-dev-neon">Think clearly. Build better. Ship faster.</span>
			</h1>
			<p class="max-w-[65ch] text-[clamp(1rem,0.94rem+0.45vw,1.3rem)] leading-relaxed text-dev-muted">
				A 3-volume Kindle series by Gabriel Clemente that teaches what actually matters: hardware-software interaction, practical functionality design, and real programming judgment.
			</p>
			<p class="font-semibold text-dev-neon">{localizedEach} each - instant Kindle access</p>
			<p class="text-sm text-dev-muted">
				What happens next: click Amazon, complete checkout, and read in minutes on Kindle or the Kindle app.
			</p>
			<div class="flex flex-wrap gap-2 text-xs text-dev-muted">
				<span class="rounded-full border border-dev-accent/25 bg-dev-panel/50 px-3 py-1">Instant Kindle delivery</span>
				<span class="rounded-full border border-dev-accent/25 bg-dev-panel/50 px-3 py-1">Read on phone, tablet, desktop, Kindle</span>
				<span class="rounded-full border border-dev-accent/25 bg-dev-panel/50 px-3 py-1">Practical, no-fluff explanations</span>
			</div>
			<div class="flex flex-wrap gap-3">
				<NeonButton href={books[0].link} label={localizedCta} trackingId="hero_primary" />
				<a class="neon-btn" href="#books">See what is inside all 3 volumes</a>
			</div>
		</div>

		<TerminalTyping />
	</section>

	<section class="reveal grid gap-6 lg:grid-cols-2">
		<div class="panel p-5 sm:p-6">
			<div class="mb-4 flex items-center justify-between gap-3">
				<h2 class="text-2xl font-bold">If it cannot be explained simply, it is not explained well</h2>
				<button type="button" class="neon-btn !px-3 !py-2 !text-xs" onclick={copyCode}>{copied ? 'Copied' : 'Copy'}</button>
			</div>
			<pre class="terminal-text overflow-x-auto rounded-lg bg-black/30 p-4">{codeSnippet}</pre>
		</div>
		<div class="panel p-5 sm:p-6">
			<h2 class="mb-3 text-2xl font-bold">What you get from this trilogy</h2>
			<ul class="space-y-3 text-dev-muted">
				<li class="flex gap-3"><span class="inline-block text-dev-neon">◉</span> Debug faster by understanding what happens under the hood.</li>
				<li class="flex gap-3"><span class="inline-block text-dev-neon">◉</span> Design features with clearer tradeoffs and fewer blind spots.</li>
				<li class="flex gap-3"><span class="inline-block text-dev-neon">◉</span> Write production-ready code with stronger engineering intuition.</li>
				<li class="flex gap-3"><span class="inline-block text-dev-neon">◉</span> Learn once and apply concepts across languages and frameworks.</li>
			</ul>
		</div>
	</section>

	<section class="reveal panel space-y-5 p-5 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-[0.2em] text-dev-neon">Why I Wrote This Series</p>
		<h2 class="section-title text-[clamp(1.4rem,1.1rem+1.5vw,2.4rem)]">Computer Science is not hard - bad explanations are</h2>
		<div class="space-y-4 text-[clamp(1rem,0.95rem+0.35vw,1.2rem)] leading-relaxed text-dev-muted">
			<p>
				I studied my first year of Computer Science in a U.S. college, and everything felt too slow. We could spend an entire semester on basic binary topics. Later, I went through bootcamps, read extensive documentation, and watched countless tutorials. In the end, I became a self-taught engineer by focusing on direct, usable explanations.
			</p>
			<p>
				What I discovered is simple: most developers do not need more complexity - they need better clarity. These books are written to remove noise, keep the useful parts, and help you apply concepts immediately.
			</p>
		</div>

		<div class="grid gap-4 lg:grid-cols-2">
			<div class="rounded-xl border border-dev-accent/20 bg-black/25 p-4">
				<p class="mb-2 text-sm font-semibold uppercase tracking-[0.12em] text-dev-accent">Overcomplicated Version</p>
				<p class="text-sm leading-relaxed text-dev-muted">
					&quot;A hash table is a data structure that uses a hash function to compute an index into an array of buckets...&quot;
				</p>
			</div>
			<div class="rounded-xl border border-dev-neon/30 bg-dev-neon/8 p-4">
				<p class="mb-2 text-sm font-semibold uppercase tracking-[0.12em] text-dev-neon">Practical Version</p>
				<p class="text-sm leading-relaxed text-dev-muted">
					A hash table is a big container made of smaller containers (buckets). Each bucket stores key-value pairs. You give the key, the hash function picks the bucket, and you get the value.
				</p>
			</div>
		</div>

		<pre class="terminal-text overflow-x-auto rounded-xl bg-black/35 p-4">[[{`{key1: value1}`}, {`{key2: value2}`}], [{`{key3: value3}`}, {`{key4: value4}`}]]</pre>
		<p class="text-dev-neon">
			This is the promise of the trilogy: simplify what matters, skip fluff, and help you make better engineering decisions with confidence.
		</p>
	</section>

	<section id="books" class="reveal space-y-5">
		<h2 class="section-title">Choose your starting point (or complete the full path)</h2>
		<p class="max-w-[70ch] text-dev-muted">
			Each volume is standalone, but together they give you a complete system-to-code perspective that most developers miss.
		</p>
		<div class="mb-2 inline-flex items-center gap-2 rounded-full border border-dev-neon/40 bg-dev-neon/10 px-3 py-1 text-xs font-semibold text-dev-neon">
			<span class="inline-block">★</span> Best place to start: Volume 1
		</div>
		<div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
			{#each books as book, i}
				<BookCard {book} index={i} />
			{/each}
		</div>
		<div class="panel flex flex-wrap items-center justify-between gap-3 p-4">
			<p class="text-sm text-dev-muted">Want the full path from fundamentals to practical programming?</p>
			<div class="flex flex-wrap gap-2">
				<NeonButton href={books[0].link} label="Get Volume 1" glow={false} trackingId="books_volume_1" />
				<NeonButton href={books[1].link} label="Get Volume 2" glow={false} trackingId="books_volume_2" />
				<NeonButton href={books[2].link} label="Get Volume 3" glow={false} trackingId="books_volume_3" />
			</div>
		</div>
	</section>

	<section class="reveal panel grid gap-5 p-5 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
		<div>
			<p class="text-xs font-semibold uppercase tracking-[0.2em] text-dev-neon">Low-risk, high-upside learning</p>
			<h2 class="mt-2 text-[clamp(1.2rem,0.95rem+1.1vw,2rem)] font-bold">Get all 3 volumes for less than $3</h2>
			<p class="mt-2 text-dev-muted">Intro Kindle pricing is currently around {localizedEach} per volume and may change without notice.</p>
		</div>
		<div class="text-center lg:text-right">
			<p class="terminal-text text-sm uppercase tracking-[0.14em] text-dev-muted">Bundle view</p>
			<p class="font-mono text-[clamp(1.3rem,1.2rem+1vw,2.1rem)] font-extrabold text-dev-neon">{bundleOffer}</p>
			<NeonButton href={books[0].link} label="Start Reading in 2 Minutes" trackingId="midpage_primary" />
			<p class="mt-2 text-xs text-dev-muted">Instant delivery on Amazon Kindle</p>
		</div>
	</section>

	<section class="reveal grid gap-6 lg:grid-cols-2">
		<div class="panel p-5 sm:p-6">
			<h2 class="mb-4 text-2xl font-bold">Reader feedback</h2>
			<p bind:this={quoteNode} class="text-[clamp(1rem,0.92rem+0.45vw,1.3rem)] italic text-dev-neon">
				{testimonialQuotes[0]}
			</p>
			<p class="mt-3 text-sm text-dev-muted">- Collected from developer conversations and Kindle readers</p>
			<a class="mt-4 inline-flex items-center gap-2 text-dev-accent hover:text-dev-neon" href="https://x.com/GABRIELxCxR" target="_blank" rel="noreferrer">
				<span aria-hidden="true">𝕏</span>
				Follow @GABRIELxCxR
			</a>
		</div>

		<div class="space-y-3">
			<h2 class="text-2xl font-bold">FAQ</h2>
			{#each faqs as item}
				<FaqItem question={item.q} answer={item.a} />
			{/each}
		</div>
	</section>
</div>

<div class="fixed inset-x-0 bottom-2 z-40 px-3 sm:hidden">
	<div class="panel flex items-center justify-between gap-2 p-2">
		<div class="min-w-0">
			<p class="truncate text-xs text-dev-muted">Start here</p>
			<p class="truncate text-sm font-semibold text-dev-neon">Volume 1 - {localizedEach}</p>
		</div>
		<a class="neon-btn !px-3 !py-2 !text-xs" href={books[0].link} target="_blank" rel="noreferrer">Get on Amazon</a>
	</div>
</div>

<div class="fixed bottom-6 right-6 z-40 hidden lg:block">
	<div class="panel flex items-center gap-3 p-3">
		<div>
			<p class="text-xs text-dev-muted">Start here</p>
			<p class="text-sm font-semibold text-dev-neon">Volume 1 - {localizedEach}</p>
		</div>
		<a class="neon-btn !px-3 !py-2 !text-xs" href={books[0].link} target="_blank" rel="noreferrer">Get on Amazon</a>
	</div>
</div>

<footer class="relative z-10 border-t border-dev-accent/20 bg-dev-panel/70 py-8">
	<div class="page-wrap flex flex-wrap items-center justify-between gap-4 text-sm text-dev-muted">
		<p>© {new Date().getFullYear()} Gabriel Clemente. All rights reserved.</p>
		<div class="flex flex-wrap items-center gap-4">
			<a class="hover:text-dev-neon" href="https://x.com/GABRIELxCxR" target="_blank" rel="noreferrer">X Profile</a>
			<a class="hover:text-dev-neon" href={amazonAuthorLink} target="_blank" rel="noreferrer">Amazon Author Page</a>
			<a
				class="font-semibold text-dev-neon transition hover:underline hover:decoration-dev-neon hover:underline-offset-4"
				href="https://solutions.gabo.rocks/"
				target="_blank"
				rel="noreferrer"
			>
				Made by GABO
			</a>
		</div>
	</div>
</footer>
