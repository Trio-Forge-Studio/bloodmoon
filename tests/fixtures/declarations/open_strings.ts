// `string & {}` stays beside literals, alone, in lists, objects and functions; a named one keeps its name.
type Name = "a" | (string & {});
export type Shown = "a" | (string & {});
type Open = string & {};
declare function plain(): "a" | (string & {});
declare function alone(): string & {};
declare function digits(): 1 | (number & {});
declare function turned(): {} & string;
declare function pattern(): "ab" | (`a${string}` & {});
declare function either(): (string & {}) | (number & {});
declare const named: Name;
declare const shown: Shown;
declare const open: Open;

export const a = plain();
export const b = alone();
export const c = digits();
export const d = turned();
export const e = pattern();
export const f = either();
export const g = named;
export const h = shown;
export const i = open;
export let j = plain();
export let k = named;
export const list = [plain()];
export const lists = [[alone()], [alone()]];
export const mixed = [plain(), "b"];
export const pair = [plain(), 1] as const;
export const object = { a: plain(), b: alone(), c: { d: digits() }, e: shown, f: named };
export const maybe = undefined! as Name | undefined;
export const maybes = undefined! as Array<Shown | undefined>;
export const text = `${alone()}` as const;
export const both = named + open;
export const either2 = named ? open : "z";
export const wide = named ? open : tostring(1);
export const record = undefined! as Record<Name, number>;
export const partial = undefined! as Partial<Record<Shown, number>>;
export const mapped = undefined! as { [K in Name]: K };
export const map = new Map<Name, Open>();
export function first(value: Name, other = plain()) {
	return value;
}
export function second() {
	return plain();
}
export function third(value: Shown) {
	if (value === "a") return value;
	return { value };
}
export const fourth = (value = alone()) => value;
export const fifth = <T extends Name>(value: T) => [value];
export const sixth = fifth("b");
export const narrowed = named === "a" ? 1 : named;
export class Holder {
	a = plain();
	b?: Name;
	readonly c = alone();
	static d = shown;
	get e() {
		return named;
	}
	f(value: Shown = "a") {
		return [value, this.b];
	}
}
export interface Props {
	name?: Name;
	open: string & {};
	size: 1 | 2 | (number & {});
}
export const props = {} as Props;
export const { name, open: opened, size } = props;
export type Keys = keyof Record<Name, 1>;
export const keys = undefined! as Keys;
export const without = undefined! as Exclude<Name, "a">;
