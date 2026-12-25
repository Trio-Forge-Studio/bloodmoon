// rules: @typescript-eslint/no-require-imports
import one = require("./one");
import type two = require( "./two" /* two */ );
export import three = require("./three");
import four from "./four";
import five = four.five;
declare const module: ModuleScript;
const a = require(module);
const b = (require)(module) as { c: number };
const c = require?.(module);
require("./six").seven();
const d = new (require(module) as unknown as new () => object)();
const e = game.require(module);
const f = require;
f(module);
export function inner(require: (from: ModuleScript) => unknown) {
	return require(module);
}
export function other() {
	const g = () => require(module, 1);
	return g;
}
{
	const require = 1;
	require(module);
}
import(module);
type R = typeof require;
print(one, five, a, b, c, d, e);
export const r: R = f;
