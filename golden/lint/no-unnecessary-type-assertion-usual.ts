// rules: @typescript-eslint/no-unnecessary-type-assertion
// fixes differ: what `a ?? b` gives is no `undefined` that only `a` may be
declare const tint: Color3 | undefined;
declare const style: { color?: Color3; text?: string; kind?: "a" | "b" };
declare const name: string | undefined;
declare function paint(color: Color3): void;
declare function maybe(color?: Color3): void;

const a = tint ?? (style.color as Color3);
const b = tint || (style.color as Color3);
const c = tint ?? style.color!;
const d: Color3 | undefined = tint ?? (style.color as Color3);
const e = name ?? (style.kind as string);
const f = name ?? (tint ?? (style.color as Color3));
const g = tint ? tint : (style.color as Color3);
const h = tint && (style.color as Color3);
paint(tint ?? (style.color as Color3));
maybe(tint ?? (style.color as Color3));
maybe(tint ?? style.color!);
const i = { j: tint ?? (style.color as Color3) };
const k = [tint ?? (style.color as Color3)];
const l = (tint ?? (style.color as Color3)).R;
const m = () => tint ?? (style.color as Color3);
const n = (): Color3 | undefined => tint ?? (style.color as Color3);
let o = tint;
o ??= style.color as Color3;
o ??= style.color!;
o = tint ?? (style.color as Color3);
const p = tint ?? (style.color as Color3 | undefined);
const q = `${name ?? (style.text as string)}`;
if (tint ?? (style.color as Color3)) print(1);
print(a, b, c, d, e, f, g, h, i, k, l, m, n, o, p, q);
