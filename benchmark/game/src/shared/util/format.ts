const SUFFIXES = ["", "K", "M", "B", "T", "Qa"];

/** 1234 becomes "1.2K". */
export function abbreviate(value: number): string {
	if (math.abs(value) < 1000) return tostring(math.floor(value));
	let index = 0;
	let scaled = value;
	while (math.abs(scaled) >= 1000 && index < SUFFIXES.size() - 1) {
		scaled /= 1000;
		index++;
	}
	return `${string.format(scaled >= 100 ? "%.0f" : "%.1f", scaled)}${SUFFIXES[index]}`;
}

/** 1234567 becomes "1,234,567". */
export function withCommas(value: number): string {
	const [whole] = tostring(math.floor(math.abs(value))).reverse().gsub("(%d%d%d)", "%1,");
	let text = whole.reverse();
	if (text.sub(1, 1) === ",") text = text.sub(2);
	return value < 0 ? `-${text}` : text;
}

export function duration(seconds: number): string {
	const total = math.max(0, math.floor(seconds));
	const hours = math.floor(total / 3600);
	const minutes = math.floor((total % 3600) / 60);
	const secs = total % 60;
	if (hours > 0) return string.format("%d:%02d:%02d", hours, minutes, secs);
	return string.format("%d:%02d", minutes, secs);
}

export function plural(count: number, one: string, many = `${one}s`) {
	return `${count} ${count === 1 ? one : many}`;
}

export function percentText(fraction: number, digits = 0) {
	return `${string.format(`%.${digits}f`, fraction * 100)}%`;
}

export function titleCase(text: string) {
	const [result] = text.gsub("(%a)([%w_']*)", (first: string, rest: string) => first.upper() + rest.lower());
	return result;
}
