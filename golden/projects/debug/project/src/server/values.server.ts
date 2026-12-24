import { $dbg } from "rbxts-transform-debug";
import type { DbgExpressionInfo } from "rbxts-transform-debug";

declare function pair(): LuaTuple<[number, string]>;
declare const part: BasePart | undefined;
function add(a: number, b: number) { return a + b; }

$dbg(add(1, 2));
$dbg(part);
const five = $dbg(5);
const total = $dbg(add(five, 1)) * 2;
const name = $dbg(part?.Name ?? "none");
const nested = $dbg($dbg(1) + 2);
if (part !== undefined) {
	// Inside.
	const again = $dbg(part.Name);
	print(again);
}
function report(value: unknown, info: DbgExpressionInfo) { print(value, info.file, info.lineNumber, info.rawText); }
const seen = $dbg(add(1, 2), report);
const shown = $dbg("x", value => print(value));
const told = $dbg(total, (value, info) => {
	print(value, info.rawText);
});
const bare = $dbg(total, () => {});
$dbg(name, function (v) { print(v); });
const tuple = $dbg(pair());
print(five, total, name, nested, seen, shown, told, bare, tuple);
