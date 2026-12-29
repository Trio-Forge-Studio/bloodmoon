import { $compileTime, $dbg, $file, $git, $nameof, $package, $print } from "rbxts-transform-debug";

// Where TypeScript has to write parentheses.
let list = [1]
$dbg(list, () => {})
let more = 2
$git().Branch.size()
export const f = () => $git();
export const g = () => $git("Commit").Commit;
export const h = () => $dbg({ a: 1 });
export const i = -$dbg(more);
export const j = "a" + $dbg("b" + "c") + $nameof(more);
export const k = $dbg(more > 1) ? $dbg(more) : $compileTime();
export const l = `${$dbg(more)} ${$file.lineNumber}`;
export const m = [...$dbg(list)];
export const n = $dbg(list)[0] + $dbg(list[0] + 1);
export const o = $file.lineNumber + 1;
list = $dbg(more === 2 ? [2] : [3]);
more = $dbg(more) as number;


if (more === 1) $print("one"); else $print("other");
for (const x of $dbg(list)) $print(x, $package.author);
while (more > 5) {
	more = $dbg(more - 1);
	// Goes with the next.
	$print(more); // After it.
}
export const q = { a: $dbg(more), [$nameof(more)]: 1, $print: 2 };
export enum Kind { A = $file.lineNumber }
export function r(x = $dbg(1), ...rest: number[]) { return $dbg(x) + rest.size(); }
$print(`${$dbg("deep")}`, () => { $print($dbg(1)); const debug_1 = $dbg(2); return debug_1; });
const late = $dbg(more, v => { const w = $dbg(v); print(w); }) + $dbg(more, () => {}); $print(late); // Three on a line.
const last = $dbg($dbg(more, d2 => { print(d2); }), print);
$print(last);
let calls = 0; $dbg(list).size(); [calls] = [$dbg(calls)]; $print($package.author);
export const before = 1; /* On
two lines. */ // And the rest.
// Of the next.
export const after = $dbg(before);
// Nothing of this stays.
