// The literal type of a name is made where the item of a pattern that has it is checked, and
// where a property is looked for in vain in an object or in a member of a union. Each order below
// tells: `keyof` has its names in the order they were made.
declare function keys<T>(): keyof T;
declare const pairs: Map<string, number>;
declare const pair: [number, number];
declare const lists: [number, number][];
interface Has<Z> { tag: "has"; held: Z }
export namespace p1 { for (const [xaZ, xaA] of pairs) { print(xaA, xaZ); } export const k = keys<{ xaA: 1; xaZ: 2 }>(); }
export namespace p2 { const [xbZ, xbA] = pair; export const k = keys<{ xbA: 1; xbZ: 2 }>(); }
export namespace p3 { const [, xcZ, ...xcA] = [1, 2, 3]; export const k = keys<{ xcA: 1; xcZ: 2 }>(); }
export namespace p4 { const { xdZ: [xdM], xdA } = { xdA: 1, xdZ: [1] }; export const k = keys<{ xdA: 1; xdM: 2; xdZ: 3 }>(); }
export namespace p5 { declare const o: { xeA: 1; xeZ: 2 }; const { xeZ, xeA } = o; export const k = keys<{ xeA: 1; xeZ: 2 }>(); }
export namespace p6 { declare const o: { xfA: 1; xfZ: 2; b: 1 }; const { xfZ: xfM, ...xfA } = o; export const k = keys<{ xfA: 1; xfM: 1; xfZ: 2 }>(); }
export namespace p7 { function f([xgZ, xgA]: [number, number]) { print(xgA, xgZ); } export const k = keys<{ xgA: 1; xgZ: 2 }>(); }
export namespace p8 { function f({ xhZ, xhA }: { xhA: number; xhZ: number }) { print(xhA, xhZ); } export const k = keys<{ xhA: 1; xhZ: 2 }>(); }
export namespace p9 { const f = ([xiZ, xiA]: [number, number]) => xiA + xiZ; export const k = keys<{ xiA: 1; xiZ: 2 }>(); }
export namespace p10 { lists.forEach(([xjZ, xjA]) => print(xjA, xjZ)); export const k = keys<{ xjA: 1; xjZ: 2 }>(); }
export namespace p11 { export const k = keys<{ xkA: 1; xkZ: 2 }>(); for (const [xkZ, xkA] of lists) print(xkZ, xkA); }
export namespace p12 { const [xlZ = 1, [xlA] = [2]] = [1] as [number?, [number]?]; export const k = keys<{ xlA: 1; xlZ: 2 }>(); }
export namespace p13 { let xmZ: number, xmA: number; [xmZ, xmA] = pair; export const k = keys<{ xmA: 1; xmZ: 2 }>(); print(xmZ, xmA); }
export namespace p14 { let xnZ: number, xnA: number; ({ xnZ, xnA } = { xnA: 1, xnZ: 2 }); export const k = keys<{ xnA: 1; xnZ: 2 }>(); print(xnZ, xnA); }
export namespace p15 { let b: number, c: number; ({ xoZ: b, xoA: c } = { xoA: 1, xoZ: 2 }); export const k = keys<{ xoA: 1; xoZ: 2 }>(); print(b, c); }
export namespace p16 { class C { m([xpZ, xpA]: [number, number]) { return xpA + xpZ; } } export const k = keys<{ xpA: 1; xpZ: 2 }>(); print(C); }
export namespace p17 { class C { constructor({ xqZ, xqA }: { xqA: 1; xqZ: 2 }) { print(xqZ, xqA); } } export const k = keys<{ xqA: 1; xqZ: 2 }>(); print(C); }
export namespace p18 { function f() { const [xrZ, xrA] = pair; return xrA + xrZ; } export const k = keys<{ xrA: 1; xrZ: 2 }>(); print(f()); }
export namespace p20 { const f = () => { const [xtZ, xtA] = pair; return xtA; }; export const k = keys<{ xtA: 1; xtZ: 2 }>(); print(f()); }
export namespace p21 { const r = lists.map(([xuZ, xuA]) => ({ xuA, xuZ })); export const k = keys<(typeof r)[number]>(); }
export namespace p23 { const { "xwZ": b, "xwA": c } = { xwA: 1, xwZ: 2 }; export const k = keys<{ xwA: 1; xwZ: 2 }>(); }
export namespace p24 { const f = ({ xxZ, xxA } = { xxA: 1, xxZ: 2 }) => xxZ + xxA; export const k = keys<{ xxA: 1; xxZ: 2 }>(); }
export namespace p25 { const [q] = [1] as const, [xyZ, xyA] = pair; export const k = keys<{ xyA: 1; xyZ: 2 }>(); }
export namespace p26 { const any1 = undefined as unknown as { [k: string]: any }; const { xzZ, xzA } = any1; const [xzN] = any1.a; export const k = keys<{ xzN: 1; xzA: 1; xzZ: 2 }>(); }
export namespace u1 { declare const u: { yaA: 1 } | { yaZ: 2 }; print("yaZ" in u); if ("yaZ" in u) print(u.yaZ); export const k = keys<{ yaA: 1; yaZ: 2 }>(); }
export namespace u2 { declare const u: { t: "a"; ybA: 1; ybZ: 1 } | { t: "b"; ybA: 1 }; if (u.t === "a") print(u.ybZ); export const k = keys<{ ybA: 1; ybZ: 2 }>(); }
export namespace u3 { const u: { t: "a"; ycA: 1; ycZ: 1 } | { t: "b"; ycA: 1 } = { t: "a", ycA: 1, ycZ: 1 }; export const k = keys<{ ycA: 1; ycZ: 2 }>(); }
export namespace u4 { declare function f(u: { t: "a"; ydA: number; ydZ: number } | { t: "b"; ydA: number }): void; declare const n: number; f({ t: "a", ydA: n, ydZ: n }); export const k = keys<{ ydA: 1; ydZ: 2 }>(); }
export namespace u5 { declare const n: number; const u = { t: "a", yeA: n, yeZ: n } satisfies { t: "a"; yeA: number; yeZ: number } | { t: "b"; yeA: number }; export const k = keys<{ yeA: 1; yeZ: 2 }>(); }
export namespace u7 { declare const u: { ygA: 1; ygZ: 1 } | undefined; print(u?.ygZ); export const k = keys<{ ygA: 1; ygZ: 2 }>(); }
export namespace u8 { declare const u: { yhA: 1; yhZ: 1 } | string; if (typeIs(u, "table")) print(u.yhZ); export const k = keys<{ yhA: 1; yhZ: 2 }>(); }
export namespace u9 { declare const u: { t: 1; yiA: 1; yiZ: 1 } | { t: 2; yiA: 2 }; declare let w: { t: 1 | 2; yiA: 1 | 2; yiZ?: 1 }; w = u; export const k = keys<{ yiA: 1; yiZ: 2 }>(); }
export namespace u10 { declare const u: { t: 1; yjA: 1; yjZ?: 1 } | { t: 2; yjA: 2 }; declare let w: { t: 1; yjA: 1; yjZ: 1 }; const v: typeof u = w; export const k = keys<{ yjA: 1; yjZ: 2 }>(); print(v); }
export namespace u11 { declare const u: { ykA: 1; ykZ: 1 } | { [k: string]: 1 }; print(u.ykZ); export const k = keys<{ ykA: 1; ykZ: 2 }>(); }
export namespace u12 { const u: { t: "a"; ylA: 1; ylZ?: 1 } | { t: "b"; ylA: 1 } = { t: "a", ylA: 1 }; export const k = keys<{ ylA: 1; ylZ: 2 }>(); }
export namespace u13 { declare const u: { ymA: 1; ymZ: 1 } | { ymA: 1 }; const { ymZ } = u as { ymA: 1; ymZ: 1 }; if (ymZ) print(u.ymA); export const k = keys<{ ymA: 1; ymZ: 2 }>(); }
export namespace u14 { declare const l: ({ t: "a"; ynA: number; ynZ: number } | { t: "b"; ynA: number })[]; l.push({ t: "a", ynA: 1, ynZ: 2 }); export const k = keys<{ ynA: 1; ynZ: 2 }>(); }
export namespace u15 { declare const u: { yoA: 1; yoZ: 1 } | { yoA: 1 }; const v = { ...u }; print(v); export const k = keys<{ yoA: 1; yoZ: 2 }>(); }
export namespace u16 { declare const u: { ypA: 1; ypZ: 1 } | { ypA: 1 }; const v: { ypA: 1; ypZ?: 1 } = u; print(v); export const k = keys<{ ypA: 1; ypZ: 2 }>(); }
export namespace u17 { class A { yqA = 1; yqZ() {} } class B { yqA = 2 } declare const u: A | B; if (u instanceof A) u.yqZ(); export const k = keys<{ yqA: 1; yqZ: 2 }>(); }
export namespace u18 { declare const u: Has<{ yrA: 1; yrZ: 1 }> | { tag: "no" }; if (u.tag === "has") print(u.held.yrZ); export const k = keys<{ yrA: 1; yrZ: 2 }>(); }
export namespace u19 { declare function g(u: { zaA: number } & { zaZ: number }): void; g({ zaZ: 1, zaA: 2 }); export const k = keys<{ zaA: 1; zaZ: 2 }>(); }
export namespace u20 { declare const n: number; const u: { zbA: number; zbZ: number } | undefined = { zbZ: n, zbA: n }; export const k = keys<{ zbA: 1; zbZ: 2 }>(); print(u); }
export namespace u21 { declare const n: number; declare function g(u?: { zcA: number; zcZ: number }): void; g({ zcZ: n, zcA: n }); export const k = keys<{ zcA: 1; zcZ: 2 }>(); }
export namespace u22 { declare const n: number; declare function g(u: { of?: { zdA: number; zdZ: number } }): void; g({ of: { zdZ: n, zdA: n } }); export const k = keys<{ zdA: 1; zdZ: 2 }>(); }
export namespace u23 { declare const n: number; declare function g(u?: { zeA: number; zeZ: () => void }): void; g({ zeZ: () => {}, zeA: n }); export const k = keys<{ zeA: 1; zeZ: 2 }>(); }
export namespace u24 { declare const r: { [k: string]: number }; print(r.zfZ, r.zfA); export const k = keys<{ zfA: 1; zfZ: 2 }>(); }
export namespace u26 { declare const r: { some: number }; print("zhZ" in r); export const k = keys<{ zhA: 1; zhZ: 2 }>(); }
export namespace u28 { declare function g(u: { [k: string]: number }): void; g({ zjZ: 1, zjA: 1 }); export const k = keys<{ zjA: 1; zjZ: 2 }>(); }
export namespace u29 { declare const u: { zkA: number; zkZ(): void } | undefined; if (u) u.zkZ(); export const k = keys<{ zkA: 1; zkZ: 2 }>(); }
export namespace u30 { declare const u: { zlA: number; zlZ(): void } | undefined; u?.zlZ(); export const k = keys<{ zlA: 1; zlZ: 2 }>(); }
export namespace u31 { declare const u: { zmA: number; zmZ: number } | string; print(typeIs(u, "string") || u.zmZ); export const k = keys<{ zmA: 1; zmZ: 2 }>(); }
export namespace u32 { function f(u: { znA: number; znZ(): void } | number) { if (!typeIs(u, "number")) u.znZ(); } export const k = keys<{ znA: 1; znZ: 2 }>(); print(f); }
export namespace u33 { declare const u: { zoA: 1 } | { zoA: 2; zoZ: 3 }; const v: { zoA: number; zoZ?: number } = { ...u, zoA: 5 }; print(v); export const k = keys<{ zoA: 1; zoZ: 2 }>(); }
export namespace u34 { declare const c: boolean; const v = c ? { zpA: 1 } : { zpA: 2, zpZ: 3 }; print(v.zpZ); export const k = keys<{ zpA: 1; zpZ: 2 }>(); }
export namespace u35 { declare const c: boolean; const v = [{ zqA: 1 }, { zqZ: 3 }]; print(v); export const k = keys<{ zqA: 1; zqZ: 2 }>(); }
