export interface Settings {
	color?: string;
	size?: number | undefined;
	on: boolean;
	nested?: { deep?: string };
}
export const plain: Settings = { on: true };
export const full: Settings = { on: true, color: "red", size: undefined, nested: { deep: "a" } };
function read(s: Settings) {
	const color = s.color;
	if (s.color !== undefined) print(s.color.size());
	if ("color" in s) print(s.color);
	delete s.color;
	s.size = undefined;
	const { size, color: other = "blue", nested } = s;
	return [color, size, other, nested?.deep] as const;
}
const spread = { ...plain, ...{ size: 1 } };
const over = { color: "a", ...plain };
const inferred = { a: plain.color, b: plain.size, c: plain.nested };
function made(on: boolean) {
	return on ? { x: 1 } : { y: "a" };
}
export type Needed = Required<Settings>;
export type Loose = Partial<Settings>;
export declare const needed: Needed;
export const color: string = needed.color;
export const size: number | undefined = needed.size;
const loose = { ...({} as Loose) };
export function pick<T, K extends keyof T>(from: T, key: K): T[K] {
	return from[key];
}
const picked = pick(plain, "color");
export type At = Settings["color"];
export const at: At = undefined;
export type Row = [name: string, age?: number, more?: string | undefined];
export const row: Row = ["a"];
export const row2: Row = ["a", 1, undefined];
export const row3 = row[1];
export class Holder {
	field?: string;
	constructor(public param?: string) {
		if (param !== undefined) this.field = param;
	}
	method(arg?: number) {
		return arg;
	}
}
new Holder(undefined).method(undefined);
export const anon = (s: { a?: string; b?: () => void }) => s;
export const anon_out = anon({});
export const map: { [k: string]: string } = {} as { a?: string };
export function same<T>(a: { v?: T }, b: { v?: T }) {
	return a.v ?? b.v;
}
export const got = same({ v: 1 }, {});
export type Maps = { [K in keyof Settings]: Settings[K] };
export type Minus = { [K in keyof Settings]-?: Settings[K] };
export type Plus = { [K in keyof Settings]+?: Settings[K] };
export declare const maps: Maps;
export const back: Settings = maps;
export const m: Plus = {};
export const shown = { maps, m };
export const w: Record<string, unknown> = plain as { color?: string };
print(picked, read, spread, over, inferred, loose, made(true));
