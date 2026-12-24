import { amount, shown, tag, type Shown } from "./base";

const both = { ...shown, more: amount() };
export const mid = both;
export function pick(of: Shown) {
	return of.tag;
}
export const name = tag(shown);
