// Looking for a property in a union some member of which lacks it makes the literal type of its
// name, which tells in the order of a later union. Every case has names of its own.
interface Has<Z> { tag: "has"; held: Z }
// ---
declare const u: { yaA: 1 } | { yaZ: 2 }; print("yaZ" in u); if ("yaZ" in u) print(u.yaZ); const k: keyof { yaA: 1; yaZ: 2 } = 1;
declare const u: { t: "a"; ybA: 1; ybZ: 1 } | { t: "b"; ybA: 1 }; if (u.t === "a") print(u.ybZ); const k: keyof { ybA: 1; ybZ: 2 } = 1;
const u: { t: "a"; ycA: 1; ycZ: 1 } | { t: "b"; ycA: 1 } = { t: "a", ycA: 1, ycZ: 1 }; const k: keyof { ycA: 1; ycZ: 2 } = 1;
declare function f(u: { t: "a"; ydA: number; ydZ: number } | { t: "b"; ydA: number }): void; declare const n: number; f({ t: "a", ydA: n, ydZ: n }); const k: keyof { ydA: 1; ydZ: 2 } = 1;
declare const n: number; const u = { t: "a", yeA: n, yeZ: n } satisfies { t: "a"; yeA: number; yeZ: number } | { t: "b"; yeA: number }; const k: keyof { yeA: 1; yeZ: 2 } = 1;
declare const u: { yfA: 1; yfZ: 1 } | { yfA: 1 }; print(u.yfZ); const k: keyof { yfA: 1; yfZ: 2 } = 1;
declare const u: { ygA: 1; ygZ: 1 } | undefined; print(u?.ygZ); const k: keyof { ygA: 1; ygZ: 2 } = 1;
declare const u: { yhA: 1; yhZ: 1 } | string; if (typeIs(u, "table")) print(u.yhZ); const k: keyof { yhA: 1; yhZ: 2 } = 1;
declare const u: { t: 1; yiA: 1; yiZ: 1 } | { t: 2; yiA: 2 }; declare let w: { t: 1 | 2; yiA: 1 | 2; yiZ?: 1 }; w = u; const k: keyof { yiA: 1; yiZ: 2 } = 1;
declare const u: { t: 1; yjA: 1; yjZ?: 1 } | { t: 2; yjA: 2 }; declare let w: { t: 1; yjA: 1; yjZ: 1 }; const v: typeof u = w; const k: keyof { yjA: 1; yjZ: 2 } = 1; print(v);
declare const u: { ykA: 1; ykZ: 1 } | { [k: string]: 1 }; print(u.ykZ); const k: keyof { ykA: 1; ykZ: 2 } = 1;
const u: { t: "a"; ylA: 1; ylZ?: 1 } | { t: "b"; ylA: 1 } = { t: "a", ylA: 1 }; const k: keyof { ylA: 1; ylZ: 2 } = 1;
declare const u: { ymA: 1; ymZ: 1 } | { ymA: 1 }; const { ymZ } = u as { ymA: 1; ymZ: 1 }; if (ymZ) print(u.ymA); const k: keyof { ymA: 1; ymZ: 2 } = 1;
declare const l: ({ t: "a"; ynA: number; ynZ: number } | { t: "b"; ynA: number })[]; l.push({ t: "a", ynA: 1, ynZ: 2 }); const k: keyof { ynA: 1; ynZ: 2 } = 1;
declare const u: { yoA: 1; yoZ: 1 } | { yoA: 1 }; const v = { ...u }; print(v); const k: keyof { yoA: 1; yoZ: 2 } = 1;
declare const u: { ypA: 1; ypZ: 1 } | { ypA: 1 }; const v: { ypA: 1; ypZ?: 1 } = u; print(v); const k: keyof { ypA: 1; ypZ: 2 } = 1;
class A { yqA = 1; yqZ() {} } class B { yqA = 2 } declare const u: A | B; if (u instanceof A) u.yqZ(); const k: keyof { yqA: 1; yqZ: 2 } = 1;
declare const u: Has<{ yrA: 1; yrZ: 1 }> | { tag: "no" }; if (u.tag === "has") print(u.held.yrZ); const k: keyof { yrA: 1; yrZ: 2 } = 1;
declare function g(u: { zaA: number } & { zaZ: number }): void; g({ zaZ: 1, zaA: 2 }); const k: keyof { zaA: 1; zaZ: 2 } = 1;
declare const n: number; const u: { zbA: number; zbZ: number } | undefined = { zbZ: n, zbA: n }; const k: keyof { zbA: 1; zbZ: 2 } = 1; print(u);
declare const n: number; declare function g(u?: { zcA: number; zcZ: number }): void; g({ zcZ: n, zcA: n }); const k: keyof { zcA: 1; zcZ: 2 } = 1;
declare const n: number; declare function g(u: { of?: { zdA: number; zdZ: number } }): void; g({ of: { zdZ: n, zdA: n } }); const k: keyof { zdA: 1; zdZ: 2 } = 1;
declare const n: number; declare function g(u?: { zeA: number; zeZ: () => void }): void; g({ zeZ: () => {}, zeA: n }); const k: keyof { zeA: 1; zeZ: 2 } = 1;
declare const r: { [k: string]: number }; print(r.zfZ, r.zfA); const k: keyof { zfA: 1; zfZ: 2 } = 1;
declare const r: { some: number }; print(r.zgZ, r.zgA); const k: keyof { zgA: 1; zgZ: 2 } = 1;
declare const r: { some: number }; print("zhZ" in r); const k: keyof { zhA: 1; zhZ: 2 } = 1;
declare function g(u: { some: number }): void; g({ some: 1, ziZ: 1, ziA: 1 }); const k: keyof { ziA: 1; ziZ: 2 } = 1;
declare function g(u: { [k: string]: number }): void; g({ zjZ: 1, zjA: 1 }); const k: keyof { zjA: 1; zjZ: 2 } = 1;
declare const u: { zkA: number; zkZ(): void } | undefined; if (u) u.zkZ(); const k: keyof { zkA: 1; zkZ: 2 } = 1;
declare const u: { zlA: number; zlZ(): void } | undefined; u?.zlZ(); const k: keyof { zlA: 1; zlZ: 2 } = 1;
declare const u: { zmA: number; zmZ: number } | string; print(typeIs(u, "string") || u.zmZ); const k: keyof { zmA: 1; zmZ: 2 } = 1;
function f(u: { znA: number; znZ(): void } | number) { if (!typeIs(u, "number")) u.znZ(); } const k: keyof { znA: 1; znZ: 2 } = 1; print(f);
declare const u: { zoA: 1 } | { zoA: 2; zoZ: 3 }; const v: { zoA: number; zoZ?: number } = { ...u, zoA: 5 }; print(v); const k: keyof { zoA: 1; zoZ: 2 } = 1;
declare const c: boolean; const v = c ? { zpA: 1 } : { zpA: 2, zpZ: 3 }; print(v.zpZ); const k: keyof { zpA: 1; zpZ: 2 } = 1;
declare const c: boolean; const v = [{ zqA: 1 }, { zqZ: 3 }]; print(v); const k: keyof { zqA: 1; zqZ: 2 } = 1;
