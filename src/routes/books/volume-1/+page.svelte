<script lang="ts">
	import { onMount } from 'svelte';
	import NeonButton from '$lib/components/NeonButton.svelte';
	import { books } from '$lib/data/books';
	import { getLocalizedPriceData } from '$lib/utils/pricing';

	const siteUrl = 'https://understanding-software-engineering.vercel.app';
	const book = books[0];
	const canonical = `${siteUrl}${book.localPath}`;
	let localizedPrice = $state('$0.99');

	onMount(() => {
		localizedPrice = getLocalizedPriceData(0.99, navigator.language).formatted;
	});

	const schema = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
					{ '@type': 'ListItem', position: 2, name: 'Books', item: `${siteUrl}/#books` },
					{ '@type': 'ListItem', position: 3, name: book.fullTitle, item: canonical }
				]
			},
			{
				'@type': 'Book',
				'@id': `${canonical}#book`,
				name: book.fullTitle,
				author: { '@type': 'Person', name: 'Gabriel Clemente' },
				inLanguage: 'en-US',
				sku: book.asin,
				offers: {
					'@type': 'Offer',
					price: '0.99',
					priceCurrency: 'USD',
					availability: 'https://schema.org/InStock',
					url: book.link
				}
			}
		]
	};
</script>

<svelte:head>
	<title>{book.fullTitle} | Kindle $0.99</title>
	<meta name="description" content="Learn hardware-software interaction in plain English. Build a foundation for debugging, performance, and real engineering decisions." />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="book" />
	<meta property="og:title" content={`${book.fullTitle} | Kindle $0.99`} />
	<meta property="og:description" content="A practical, beginner-friendly explanation of hardware-software interaction for developers." />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content="/og-cover.svg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={book.fullTitle} />
	<meta name="twitter:description" content="Volume 1 of Understanding Software Engineering by Gabriel Clemente." />
	<script type="application/ld+json">{JSON.stringify(schema)}</script>
</svelte:head>

<section class="page-wrap reveal py-10 sm:py-14">
	<div class="panel max-w-4xl space-y-6 p-5 sm:p-8">
		<p class="text-xs uppercase tracking-[0.16em] text-dev-neon">Volume 1</p>
		<h1 class="section-title text-[clamp(1.6rem,1.2rem+1.6vw,2.5rem)]">{book.fullTitle}</h1>
		<p class="text-dev-muted">
			This volume explains how software really runs: from CPU and memory behavior to operating-system-level execution patterns. You will build intuition that makes debugging and performance decisions much easier.
		</p>
		<p class="font-semibold text-dev-neon">Current local estimate: {localizedPrice}</p>
		<ul class="space-y-2 text-dev-muted">
			{#each book.highlights as h}
				<li class="flex gap-2"><span class="text-dev-neon">◉</span>{h}</li>
			{/each}
		</ul>
		<div class="flex flex-wrap gap-3">
			<NeonButton href={book.link} label={`Buy Volume 1 on Amazon (${localizedPrice})`} />
			<a class="neon-btn" href="/books/volume-2">Next: Volume 2</a>
		</div>
	</div>
</section>
