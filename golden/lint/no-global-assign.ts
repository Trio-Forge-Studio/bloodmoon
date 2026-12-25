// rules: no-global-assign
NaN = 1;
Infinity++;
undefined += 1;
--Math;
[Array, Object = Set] = [1, 2];
({ Map, a: WeakMap = 1, ...Promise } = {});
for (Symbol of [1]) print(Symbol);
for (String in {}) print(String);
(Number as unknown) = 1;
Error! = 1;
game = 1;
print = 1;
workspace.Name = "a";
globalThis = 1;
Boolean ??= 1;
require = 1;
exports = 1;
let Date = 1;
Date = 2;
export function f(Proxy: number) {
	Proxy = 1;
	JSON = 1;
	{
		const Reflect = 1;
		Reflect = 2;
	}
	Reflect = 3;
}
declare global {
	let RegExp: number;
}
RegExp = 1;
type Function = 1;
Function = 2;
Array.a = 1;
print(eval);
toString = 1;
SuppressedError = 1;
