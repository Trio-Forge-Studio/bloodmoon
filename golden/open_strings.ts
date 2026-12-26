// `string & {}` is not `string`: beside literals it keeps them apart. In Luau it is a string like any other.
type Name = "a" | "b" | (string & {});
type Size = 1 | 2 | (number & {});
type Path = "x/y" | (`${string}/${string}` & {});
type Either = (string & {}) | (number & {});
type Named = ({} & string) | undefined;

declare const name: Name;
declare const size: Size;
declare const path: Path;
declare const either: Either;
declare const named: Named;
declare const alone: string & {};
declare const count: number & {};
declare const flag: Name | false;
declare const mixed: Name | Size | undefined;

export const added = name + "!";
export const before = "!" + name;
export const both = name + alone;
export const text = `${name}-${size}-${path}-${alone}-${count}-${either}`;
export const sum = size + 1;
export const sums = size + count;
export const product = size * count - -size;
export const loose = either + "";
export const whole = math.floor(count);
export const less = size < count && name < alone;

if (name) print("name");
if (size) print("size");
if (alone) print("alone");
if (count) print("count");
if (named) print("named");
if (flag) print("flag");
if (mixed) print("mixed");
export const picked = name || alone;
export const other = size && count;
export const third = named ?? "none";
export const turned = !name;
export const chosen = count ? 1 : 2;

export const upper = name.upper();
export const size1 = alone.size();
export const part = name.sub(1, 2);
export const [found] = alone.split("a");
export const long = named?.size();
export const letters = [..."abc"];

if (typeIs(either, "string")) print(either.size());
else print(either + 1);
if (typeIs(name, "string")) print(name);
if (typeIs(mixed, "number")) print(mixed + 1);
if (typeOf(mixed) === "string") print(mixed);
if (name === "a") print(name);
switch (name) {
	case "a":
		print(1);
		break;
	case "b":
		print(2);
		break;
	default:
		print(name);
}

export function step(from: Size, counts: Record<Name, number>, list: Array<number>) {
	let at: number & {} = from;
	at += 1;
	at++;
	list[at] = at;
	print(list[size], list[count], counts[name], counts.a, counts[alone]);
	counts[name] = 1;
	counts[alone] += 2;
	delete counts[name];
	for (const i of $range(1, count)) print(i);
	return at;
}

export const object = { [name]: 1, [alone]: 2, [count]: 3 };
export const map = new Map<Name, Size>([["a", 1], [name, size]]);
export const set = new Set<Name>(["a", name]);
for (const [key, value] of map) print(key + value);
for (const key of set) if (key) print(key.upper());
export const list: Array<Name> = ["a", "c", name];
export const joined = list.join(", ");
export const has = list.includes("z");
for (const one of list) print(one.size());
export function each(sizes: Record<Name, Size>) {
	for (const [key, value] of pairs(sizes)) print(key, value);
}

export function pick<T extends Name>(value: T, size: Size = 1): T {
	print(value + "!", size + 1);
	if (value) print(value);
	return value;
}
export const got = pick("c");
export const got1 = pick(name, 5);

interface Props {
	name?: Name;
	size?: Size;
}
export function show({ name = "a", size }: Props) {
	if (size) print(size + 1);
	print(name + "!", size !== undefined ? size + 1 : 0);
	return tostring(name) + tostring(size);
}
export function letter(name: Name) {
	for (const c of name) print(c);
	return tonumber(name) ?? name.size();
}
