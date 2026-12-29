// Asks for them once they were checked.
import { size } from "./index";
import { isText, Tester } from "./tests";
import { isLong, made } from "./through";

export function last(value: string | Array<number>) {
	if (isLong(value)) return value + size(value);
	if (made(value)) return value;
	return value[0] + 1;
}
export const passed = { isText, isLong, made, tester: new Tester() };
