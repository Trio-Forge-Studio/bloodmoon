// Asks for guards of files that are checked after it.
import { isText, Tester } from "./tests";
import { isLong } from "./through";

export function size(value: string | Array<number>) {
	return isText(value) ? value + 1 : value[0] + 1;
}
export const texts = (all: Array<string | number>) => all.filter(isText);
export function longer(value: string | Array<number>) {
	return isLong(value) ? value + 1 : value.size();
}
export const tested = (value: string | Array<number>) => (new Tester().has(value) ? value + 1 : value[0] + 1);
