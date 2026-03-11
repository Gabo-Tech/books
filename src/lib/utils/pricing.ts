const EUR_REGIONS = new Set([
	'AT',
	'BE',
	'BG',
	'HR',
	'CY',
	'EE',
	'FI',
	'FR',
	'DE',
	'GR',
	'HU',
	'IE',
	'IT',
	'LV',
	'LT',
	'LU',
	'MT',
	'NL',
	'PT',
	'RO',
	'SK',
	'SI',
	'ES',
	'IS',
	'LI'
]);

const USD_TO_CURRENCY: Record<string, number> = {
	USD: 1,
	EUR: 0.92,
	CHF: 0.88,
	GBP: 0.79,
	NOK: 10.6,
	SEK: 10.4,
	DKK: 6.9,
	PLN: 3.95,
	CZK: 23.1
};

function extractRegion(locale: string) {
	const normalized = locale.replace('_', '-');
	const parts = normalized.split('-');
	return parts.length > 1 ? parts[parts.length - 1].toUpperCase() : 'US';
}

export function detectCurrencyFromLocale(locale: string) {
	const region = extractRegion(locale);
	if (region === 'CH') return 'CHF';
	if (region === 'GB') return 'GBP';
	if (region === 'NO') return 'NOK';
	if (region === 'SE') return 'SEK';
	if (region === 'DK') return 'DKK';
	if (region === 'CZ') return 'CZK';
	if (region === 'PL') return 'PLN';
	if (EUR_REGIONS.has(region)) return 'EUR';
	return 'USD';
}

export function getLocalizedPriceData(usdPrice: number, locale = 'en-US') {
	const currency = detectCurrencyFromLocale(locale);
	const rate = USD_TO_CURRENCY[currency] ?? 1;
	const amount = Number((usdPrice * rate).toFixed(2));
	const formatted = new Intl.NumberFormat(locale, {
		style: 'currency',
		currency,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}).format(amount);

	return {
		currency,
		amount,
		formatted,
		isConverted: currency !== 'USD'
	};
}
