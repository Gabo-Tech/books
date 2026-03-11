export type Book = {
	title: string;
	fullTitle: string;
	subtitle: string;
	description: string;
	link: string;
	localPath: string;
	asin: string;
	highlights: string[];
};

export const books: Book[] = [
	{
		title: 'Volume 1',
		fullTitle: 'Understanding Software Engineering Vol 1: Hardware-Software Interaction',
		subtitle: 'Hardware-Software Interaction',
		description:
			'Build intuition for how CPUs, memory, operating systems, and code execution work together in real systems.',
		link: 'https://www.amazon.com/Understanding-Software-Engineering-Vol-hardware-ebook/dp/B0D3JQRJ7R',
		localPath: '/books/volume-1',
		asin: 'B0D3JQRJ7R',
		highlights: ['Computer architecture basics', 'Execution model clarity', 'System-level thinking']
	},
	{
		title: 'Volume 2',
		fullTitle: 'Understanding Software Engineering Vol 2: Functionalities',
		subtitle: 'Functionalities',
		description:
			'Learn how robust software features are designed, validated, and evolved with maintainability in mind.',
		link: 'https://www.amazon.com/Understanding-Software-Engineering-Vol-Functionalities-ebook/dp/B0DMXS93JB',
		localPath: '/books/volume-2',
		asin: 'B0DMXS93JB',
		highlights: ['Feature decomposition', 'Reliable design patterns', 'Quality and scalability']
	},
	{
		title: 'Volume 3',
		fullTitle: 'Understanding Software Engineering Vol 3: Programming',
		subtitle: 'Programming',
		description:
			'Apply practical programming principles to ship cleaner code, faster iterations, and production-ready solutions.',
		link: 'https://www.amazon.com/Understanding-Software-Engineering-Vol-Programming-ebook/dp/B0DGJ5KX38',
		localPath: '/books/volume-3',
		asin: 'B0DGJ5KX38',
		highlights: ['Modern coding workflows', 'Debugging mastery', 'Code craftsmanship']
	}
];
