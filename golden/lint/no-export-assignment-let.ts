let value = 1;
value += 1;
const fixed = 1;
let { a: [deep = 1], ...rest } = { a: [fixed], b: 2 };
let first, second = 2;
var old = 1;
function made() {}
{
	let inner = 1;
	print(inner);
}
declare let outside: number;
interface typed {}
let typed = 1;
let valued = 1;
type valued = number;
function around(hidden: number) {
	let local = hidden;
	return local;
}
import given from "./no-export-assignment-let";
export let shown = 1;
export = value;
export = (value);
export = value as number;
export = value!;
export = { value };
export = value.a;
export = fixed;
export = deep;
export = rest;
export = second;
export = old;
export = made;
export = inner;
export = outside;
export = typed;
export = valued;
export = hidden;
export = local;
export = given;
export = shown;
export = nothing;
export = late;
let late = first;
declare module "other" {
	let value: number;
	const outside: number;
	export = value;
	export = outside;
	export = late;
}
