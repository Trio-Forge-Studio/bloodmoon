// A type with more fields than a function of Luau may have variables: 200. No object alone has too many.
import { is } from "bloodmoon";
import type { u8 } from "bloodmoon";

type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";
interface Wide {
	first: Record<`a${Digit}${Digit}`, u8>;
	second: { [K in `b${Digit}${Digit}`]: u8 };
	third: { last: { c: u8; list: Array<{ d: u8 }> } };
}
const digits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const wide = (value: number): unknown => {
	const all: Record<string, Record<string, unknown>> = { first: {}, second: {}, third: { last: { c: value, list: [{ d: value }] } } };
	for (const x of digits) {
		for (const y of digits) {
			all.first[`a${x}${y}`] = 1;
			all.second[`b${x}${y}`] = 1;
		}
	}
	return all;
};
assert(is<Wide>(wide(1)) && !is<Wide>(wide(256)) && !is<Wide>({}));
const wrong = wide(1) as Record<string, Record<string, unknown>>;
wrong.second.b99 = 256;
assert(!is<Wide>(wrong));
