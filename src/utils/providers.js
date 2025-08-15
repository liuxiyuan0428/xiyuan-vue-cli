import axios from 'axios';

async function queryDuckDuckGo(keyword) {
	// Fallback demo provider: we fake price and url based on search results
	const { data } = await axios.get('https://duckduckgo.com/ac/', {
		params: { q: keyword }
	});
	const items = Array.isArray(data) ? data.slice(0, 5) : [];
	return items.map((x, idx) => ({
		id: `ddg-${idx}-${x.phrase}`,
		title: x.phrase,
		price: Math.round(Math.random() * 10000) / 100,
		url: `https://duckduckgo.com/?q=${encodeURIComponent(x.phrase)}`,
		source: 'DuckDuckGo'
	}));
}

async function queryWikipedia(keyword) {
	const { data } = await axios.get('https://en.wikipedia.org/w/api.php', {
		params: {
			origin: '*',
			action: 'opensearch',
			search: keyword,
			limit: 5,
			format: 'json'
		}
	});
	const titles = Array.isArray(data?.[1]) ? data[1] : [];
	const urls = Array.isArray(data?.[3]) ? data[3] : [];
	return titles.map((t, i) => ({
		id: `wiki-${i}-${t}`,
		title: t,
		price: Math.round(Math.random() * 10000) / 100,
		url: urls[i] || 'https://wikipedia.org',
		source: 'Wikipedia'
	}));
}

export async function compareAcrossProviders(keyword) {
	const [a, b] = await Promise.allSettled([
		queryDuckDuckGo(keyword),
		queryWikipedia(keyword)
	]);
	const items = [];
	if (a.status === 'fulfilled') items.push(...a.value);
	if (b.status === 'fulfilled') items.push(...b.value);
	// sort asc by price
	items.sort((x, y) => Number(x.price) - Number(y.price));
	return items;
}