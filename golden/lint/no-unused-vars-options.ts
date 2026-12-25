// rules: @typescript-eslint/no-unused-vars [{ "args": "all", "argsIgnorePattern": "^_", "varsIgnorePattern": "^(_|Unused)", "caughtErrorsIgnorePattern": "^_|^ignored$", "destructuredArrayIgnorePattern": "^_", "ignoreRestSiblings": true }]
import { _imported, imported } from "a";
declare function use(...args: Array<unknown>): number;
declare const list: Array<number>;
declare const obj: { a: number; b: number; c: { d: number }; e: number };

const _never = 1;
const never = 1;
let _written = 1;
_written = 2;
let written = 1;
written = 2;
function _func() {}
class UnusedClass {}
interface UnusedFace {}
type Face = 1;
enum _Enum {}
namespace _Space {}
const onlyType = 1;
export type T = typeof onlyType;

export function params(_a: number, b: number, c: number, _d: number, e: number) {
	use(c);
}
export function patterns([_a, b]: Array<number>, { _c, d }: { _c: number; d: number }, _e = 1, ..._f: Array<number>) {}
export function generic<_T, U>() {}
export function writes(a: number) {
	a = 1;
}

try {
	use();
} catch (_e) {}
try {
	use();
} catch (ignored) {}
try {
	use();
} catch (e) {}
try {
	use();
} catch ({ message }) {}

const [_x, y, _z = 1, [_deep, deep], ..._rest] = list as never;
let _p: number, q: number, r: number;
[_p, q] = list;
[r = 1] = list;
let _s: number, s: number;
[_s] = list;
[s] = list;

const { a, b: renamed, c: { d }, ...others } = obj;
use(others);
const { a: a1, b: b1 = 2, ...others1 } = obj;
const { a: a2 } = obj;
let a3: number, b3: number, others3: object;
({ a: a3, b: b3 = 1, ...others3 } = obj);
let a4: number;
({ a: a4 } = obj);
let e: number, others5: object;
({ e, ...others5 } = obj);
for (const { a, ...others } of [obj]) use(others);
