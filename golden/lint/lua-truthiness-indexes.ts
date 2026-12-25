// rules: roblox-ts/lua-truthiness
// An index signature counts only when its key is `string` or `number` itself.
type Tagged = number & { readonly _tag: "tagged" };
type Unwrapped<T> = T extends Array<infer V> ? V : never;

interface Lists {
	byTag: Array<{ [key: Tagged]: string }>;
	byName: Array<{ [key: string]: string }>;
}

declare const byTag: { [key: Tagged]: string } | undefined;
declare const byNumber: { [key: number]: string } | undefined;
declare const byName: { [key: string]: string } | undefined;
declare const byPrefix: { [key: `on${string}`]: string } | undefined;
declare const bySymbol: { [key: symbol]: string } | undefined;
declare const both: { [key: Tagged]: string; [key: string]: string } | undefined;
declare const called: { [key: Tagged]: string; (): void } | undefined;
declare const mapped: { [K in Tagged]: string } | undefined;
declare const mappedName: Record<string, string> | undefined;

if (byTag) {
}
if (byNumber) {
}
if (byName) {
}
if (byPrefix) {
}
if (bySymbol) {
}
if (both) {
}
if (called) {
}
if (mapped) {
}
if (mappedName) {
}

export const first = byTag || {};
export const second = byName || {};

export function waits<K extends keyof Lists>(
	any: false | (Unwrapped<Lists[K]> & object),
	named: false | (Unwrapped<Lists["byName"]> & object),
) {
	return [any || 1, named || 1];
}
