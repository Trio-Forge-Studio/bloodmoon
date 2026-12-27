// What a test leaves of an `unknown` beside a `{}`: which of the two types stays changes nothing in the Luau.
interface Settings {
	name?: string;
	size?: number;
}

function wide(x: {}) {
	return typeOf(x);
}

export function either(v: unknown) {
	const first = v || {};
	const second = v ?? {};
	return [wide(first), wide(second)];
}

export function chosen(v: unknown, own: boolean) {
	if (v) {
		const x = own ? v : {};
		return wide(x);
	}
	const y = own ? {} : v ?? {};
	return wide(y);
}

export function listed(v: unknown) {
	const all = [v || {}, {}];
	const count = all.size();
	const names = new Array<string>();
	for (const x of all) names.push(typeOf(x));
	return [`${count}`, ...names];
}

export function with_field(v: unknown) {
	const x = v || { a: 1 };
	return typeIs(x, "table") ? "table" : wide(x);
}

export function read(v: unknown) {
	const { name = "none", size = 0 } = (v ?? {}) as Settings;
	return `${name} ${size}`;
}

export function counted(v: unknown) {
	let keys = 0;
	for (const [_] of pairs(v || {})) keys += 1;
	return keys;
}

export function kept(v: unknown) {
	let x = v;
	if (x === undefined) x = {};
	const spread = { ...((v ?? {}) as Settings), size: 3 };
	return `${typeIs(x, "table")} ${spread.name ?? "none"} ${spread.size}`;
}
