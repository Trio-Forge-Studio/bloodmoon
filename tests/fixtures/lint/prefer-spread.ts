// rules: prefer-spread
interface F {
	apply(owner: unknown, given: number[]): void;
	g: F;
	h?: F;
}
declare const f: F;
declare const list: number[];
f.apply(undefined, list);
f.apply(null, list);
f.apply(void 0, list);
f.apply((undefined), (list));
f["apply"](undefined, list);
f[`apply`](undefined, list);
f?.apply(undefined, list);
(f?.apply)(undefined, list);
f.apply(f, list);
f.apply(undefined, [1]);
f.apply(undefined, ([1]));
f.apply(undefined, ...list);
f.apply(...list, list);
f.apply(undefined);
f.apply(undefined, list, 1);
f.g.apply(f, list);
f.g.apply( f /* same */, list);
f.g.apply(undefined, list);
f.g.apply(f.g, list);
f.g.g.apply(f.g, list);
f.g.g.apply(f["g"], list);
f.h?.apply(f, list);
(f.h)!.apply(f, list);
(f.g).apply((f), list);
f["g"].apply(f, list);
f.g["apply"](f, list);
f!.apply(undefined, list);
f.g.apply(f as F, list);
(() => f)().apply(undefined, list);
f.call(undefined, list);
apply(undefined, list);
