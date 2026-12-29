// rules: @typescript-eslint/no-var-requires
import one = require("./one");
declare const module: ModuleScript;
const a = require(module);
let b;
b = require(module);
const c = require(module) as { d: number };
const d = require(module)!;
const e = require(module).f;
const g = require(module)?.f;
const h = require(module)["f"];
const i = require?.(module);
const j = (require(module));
const k = [require(module)];
const l = { m: require(module) };
const { m = require(module) } = l as { m?: unknown };
print(require(module));
new (require(module))();
new F(require(module));
require(module);
require(module)();
const n = <number>require(module);
const o = require(module) satisfies unknown;
const p = () => require(module);
const q = `${require(module)}`;
const r = a ?? require(module);
function inner(require: (from: ModuleScript) => unknown, s = require(module)) {
	const t = require(module);
	return [s, t];
}
print(one, b, c, d, e, g, h, i, j, k, m, n, o, p, q, r, inner);
