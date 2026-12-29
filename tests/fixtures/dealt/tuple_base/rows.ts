export interface Row extends LuaTuple<[number, string]> {}
export function read(): Row {
	return $tuple(1, "x");
}
export class Nothing {}
