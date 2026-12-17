// Typo-tolerant product search (no external library needed)

// Edit distance that counts a swapped pair ("appel" -> "apple") as 1 typo
const editDistance = (a, b) => {
	const dp = Array.from({ length: a.length + 1 }, () =>
		new Array(b.length + 1).fill(0),
	);

	for (let i = 0; i <= a.length; i++) dp[i][0] = i;
	for (let j = 0; j <= b.length; j++) dp[0][j] = j;

	for (let i = 1; i <= a.length; i++) {
		for (let j = 1; j <= b.length; j++) {
			const cost = a[i - 1] === b[j - 1] ? 0 : 1;

			dp[i][j] = Math.min(
				dp[i - 1][j] + 1, // delete
				dp[i][j - 1] + 1, // insert
				dp[i - 1][j - 1] + cost, // replace
			);

			// swapped letters
			if (
				i > 1 &&
				j > 1 &&
				a[i - 1] === b[j - 2] &&
				a[i - 2] === b[j - 1]
			) {
				dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
			}
		}
	}

	return dp[a.length][b.length];
};

// Longer words are allowed more typos; short words must match exactly
const allowedTypos = (length) => (length <= 3 ? 0 : length <= 5 ? 1 : 2);

const tokenize = (text = "") =>
	String(text)
		.toLowerCase()
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.split(/[^a-z0-9]+/)
		.filter(Boolean);

// Lower score = better match. Infinity = no match.
const scoreToken = (token, words) => {
	let best = Infinity;

	for (const word of words) {
		if (word === token) return 0; // exact
		if (word.startsWith(token)) {
			best = Math.min(best, 0.5); // "app" -> "apple"
			continue;
		}
		if (token.length >= 3 && word.includes(token)) {
			best = Math.min(best, 1);
			continue;
		}

		const maxTypos = allowedTypos(token.length);
		if (maxTypos === 0) continue;

		// compare with the whole word, and with the word's start
		// (so half-typed misspellings like "appl" / "aple" still work)
		const distance = Math.min(
			editDistance(token, word),
			editDistance(token, word.slice(0, token.length)),
		);

		if (distance <= maxTypos) best = Math.min(best, 1 + distance);
	}

	return best;
};

export const searchProducts = (products, query) => {
	const tokens = tokenize(query);

	if (tokens.length === 0) return products;

	return products
		.map((item) => {
			const words = tokenize(`${item.name} ${item.category} ${item.unit}`);

			let total = 0;
			for (const token of tokens) {
				const score = scoreToken(token, words);
				if (score === Infinity) return null; // every typed word must match
				total += score;
			}

			return { item, total };
		})
		.filter(Boolean)
		.sort((a, b) => a.total - b.total) // best matches first
		.map((entry) => entry.item);
};  