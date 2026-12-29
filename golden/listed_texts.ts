// A text such as "0" names a place of a list too, wherever the type of the key lets one in. Another text is a name.
function read<T extends readonly number[]>(of: T, key: keyof T) {
	return of[key];
}
function one<T extends readonly number[], K extends keyof T>(of: T, key: K) {
	return of[key];
}
function write<T extends number[]>(of: T, key: keyof T, value: T[keyof T]) {
	of[key] = value;
}
const pair: [number, number] = [7, 9];
print(read(pair, "0"), read(pair, "1"), read(pair, 0), one(pair, "1"), one(pair, 1));
write(pair, "0", 8);
write(pair, 1, 10);
print(pair[0], pair[1]);

// Any text at all.
interface Tagged extends Array<number> {
	[name: string]: unknown;
}
const list = [1, 2, 3];
const tagged = list as unknown as Tagged;
function get(key: string) {
	return tagged[key];
}
function set(key: string, value: number) {
	tagged[key] = value;
}
set("tag", 5);
set("0", 6);
print(get("tag"), get("0"), get("2"), get("01"), get("-1"), get("1.5"), list[0]);
const { [`${1}` as string]: taken } = tagged;
print(taken);

// The program may have a variable that is called as a function of Luau.
type Named = number[] & { tag?: number };
function own(of: Named, key: 0 | "0" | "tag") {
	const tonumber = (of: unknown) => of === "tag";
	return [of[key], tonumber(key)] as const;
}
const named: Named = [3, 4];
named.tag = 12;
print(own(named, 0)[0], own(named, "0")[0], own(named, "tag")[0]);
function digits(of: Named, key: `${number}` | "tag") {
	return of[key];
}
print(digits(named, "1"), digits(named, "01"), digits(named, "tag"));
const missing: { key?: "0" | "tag" } = {};
print(named[missing.key!]);
let turns = 0;
function turn(): "1" | "tag" {
	turns++;
	return turns % 2 === 0 ? "tag" : "1";
}
named[turn()] = 20;
named[turn()] = 21;
print(named[1], named.tag, turns);
export {};
