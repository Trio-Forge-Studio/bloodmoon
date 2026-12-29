// A macro may be named without a call where it is only tested, when an intersection beside
// `undefined` hides from roblox-ts that it is one.
export {};

interface Own {
	get(key: string): number;
	has(key: string): boolean;
	own: string;
}
type Both = Map<string, number> & Own;
declare const maybe: Both | undefined;
declare const inner: { at?: Both; deep: { at: Both | undefined } | undefined };
declare const list: (number[] & { push(): void }) | undefined;
declare const either: Both | (Set<string> & { has(key: string): boolean; other: string });

print(maybe?.get !== undefined, (maybe?.get) === undefined, !maybe?.get);
print(maybe?.["get"] !== undefined, typeOf(maybe?.get), typeIs(maybe?.has, "function"));
print(inner.at?.get !== undefined, inner.deep?.at?.has !== undefined);
print(list?.push !== undefined);
print(either.has !== undefined);
