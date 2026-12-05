export const removalMessage = (deleteAt) => {
	if (!deleteAt) return null;

	const ms = new Date(deleteAt).getTime() - Date.now();
	if (ms <= 0) return "Will be removed shortly";

	const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

	const minutes = Math.ceil(ms / 60000);
	if (minutes < 60) return `Will be removed in ${plural(minutes, "minute")}`;

	const hours = Math.ceil(ms / 3600000);
	if (hours < 24) return `Will be removed in ${plural(hours, "hour")}`;

	return `Will be removed in ${plural(Math.ceil(ms / 86400000), "day")}`;
};