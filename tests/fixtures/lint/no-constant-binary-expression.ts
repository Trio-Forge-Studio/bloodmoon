// rules: no-constant-binary-expression
declare const a: unknown;
declare const b: { c?: { d: number } } | undefined;
declare const n: number;
declare function f(): boolean;
declare function String(value?: unknown): string;
declare class Own {}

export const short = [
	[] && a, {} || a, [a] || a, "" && a, "x" || a, `x${n}` && a, `${n}` && a, !0 && a, !n && a, (void f()) || a, (typeof a) && a, 1 && a, n && 1, (n, 1) && a,
	(() => n) || a, class {} && a, new Own() || a, (n && false) && a, (n || true) || a, (f() && n) && a, -1 || a, -n || a,
	undefined && a, null ?? a, undefined ?? a, {} ?? a, [] ?? a, n + 1 ?? a, !n ?? a, typeof n ?? a, void n ?? a, `${n}` ?? a, "x" ?? a, (a ?? null) ?? a, (a ?? 1) ?? a, (a ?? undefined) ?? 2, (a && 1) ?? a, (a, 1) ?? a, n ?? a, b?.c ?? a, new Own() ?? a, (n === 1) ?? a, (() => a) ?? a, f() ?? a, Boolean(n) ?? a, String(n) ?? a, Number(n) ?? a, (n ? 1 : 2) ?? a, (a as number) ?? a, (1 as number) ?? a, n! ?? a,
];
export let v: number | undefined = 1;
export const given = [(v = 1) ?? a, (v = undefined) ?? a, (v = n) ?? a, (v! += 1) ?? a, (v ??= 1) ?? a, v++ ?? a, (v = 1) && a, (v &&= 0) && a];
export const nothing = [
	a === null, null === a, {} === null, null === {}, [] == undefined, undefined != [], n + 1 === undefined, null !== 1, null == null, null == undefined, undefined === undefined, a ?? 1 === null, (a ?? 1) === null, (a ?? null) === null, (a ?? undefined) == undefined, void 0 === null, void 0 === a, typeof a === null, `${n}` == null, (a, null) === null, b?.c === undefined, b!.c!.d === undefined, (1 as unknown) === null, new Own() === null, f() === null, Boolean(a) === null, String(a) === null, Symbol() === undefined,
];
export const truth = [
	a === true, {} === true, [] === false, true === {}, true !== [a], !a === true, !{} === true, !0 !== false, (() => 1) === true, class {} === true, new Own() === true, `${n}` === true, "x" === true, true === false, true === "x", v++ === true, n + 1 === true, n < 1 === true, (n & 1) === false, (n << 1) === false, n in {} === true, typeof a === true, void a === true, -n === true, (a, 1) === true, (a, n) === true, undefined === true, a === !1, a === !n, Boolean() === a, Boolean(1) === {}, Boolean(n) === {}, {} === Boolean(1), (v = 1) === true, (v = n) === true, (v! += 1) === true, (v ||= 1) === true, Number(a) === true, String(a) === true, Boolean(a) === true, Boolean({}) === true, delete b!.c === true, (a && n) === true, (n ? 1 : 2) === true,
];
export const loose = [
	a == true, {} == true, [] == true, [a] == true, [a, n] == true, [, a] == true, [, ,] == true, [...[a], n] == true, true == class {}, (() => 1) != true, void a == true, typeof a == true, !a == true, !1 == true, -n == true, new Own() == true, Boolean() == true, Boolean(a) == true, "x" == true, 0 == false, undefined == true, `x` == true, `${n}` == true, (v = 1) == true, (v = n) == true, (v! += 1) == true, (a, 1) == true, v++ == true, n + 1 == true,
];
export const fresh = [
	a === {}, {} === a, a !== [], [] !== {}, a === (() => 1), a === function () {}, a === class {}, a === new Own(), new Map() === a, new Set() === new Set(), new Set() == a, new Set() == new Set(), [] == {}, [] != a, a === (n, {}), a === (v = 1), a === (f() ? {} : []), a === (f() ? {} : a), a === (f() ? {} : []) , a === ({}), a === ([] as unknown), new Own() == {}, new Error("x") === a, new b!.c!(1) === a,
];
export const less = [1 < 2, 1 < n, -1 >= +1];
if ([] === a || !{} && a) { f(); }
export function own(undefined: number, Map: new () => object) { return [undefined ?? a, new Map() === a, undefined === null, a === undefined, `a` && n]; }
