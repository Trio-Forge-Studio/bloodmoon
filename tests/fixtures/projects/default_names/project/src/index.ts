// TypeScript's name for what is exported as `default` where it is declared is `default`, and by it the members of a union are sorted.
// Two of them have one name, and go by where they are: by their file, and then by their place in it.
import Bolt, { Nut } from "@rbxts/things";
import zulu from "./kinds/apple";
import Beta, { Yard, able } from "./kinds/classes";
import Mike from "./kinds/late";
import Alpha from "./kinds/pear";
import { Zed, echo } from "./kinds/plain";
import { guard, kinds } from "./macros";

export const both = guard<Alpha | zulu>();
export const all = guard<echo | Alpha | Zed | zulu | Mike>();
export const packed = guard<Bolt | Nut | Alpha>();
export const listed = guard<(Alpha | echo | zulu)[]>();

print(kinds<Alpha | zulu>(), kinds<echo | Alpha | Zed | zulu | Mike>(), kinds<Bolt | Nut | Alpha>());

export function pick(n: number) {
	if (n === 1) return new Beta();
	if (n === 2) return new able();
	return new Yard();
}

export function choose(n: number, a: Alpha, z: zulu, e: echo, q: Zed, m: Mike, b: Bolt, u: Nut) {
	if (n === 1) return a;
	if (n === 2) return e;
	if (n === 3) return z;
	if (n === 4) return q;
	if (n === 5) return m;
	return n === 6 ? b : u;
}

export function made(a: Alpha, z: zulu) {
	return { first: math.random() > 0.5 ? a : z, second: [z, a] };
}
