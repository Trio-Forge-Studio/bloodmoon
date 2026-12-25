// rules: no-else-return
declare const a: boolean;
declare const b: boolean;
declare const outer: number;
declare function use(...args: Array<unknown>): number;

export function f1(): number { try { return use(); } catch (e) { if (a) { return 1; } else { const e = 2; return e; } } }
export function f2(): number { try { return use(); } catch (e) { { if (a) { return 1; } else { const e = 2; return e; } } } }
export function f3(): number { { if (a) { return 1; } else { const v = 1; use(v); } if (b) { var v = 2; use(v); } } return 1; }
export function f4(): number { { if (a) { return 1; } else { const v = 1; use(v); } } if (b) { var v = 2; use(v); } return 1; }
export function f5(): number { if (a) { return 1; } else { const outer = 1; use(outer); } return (() => outer)(); }
export function f6(): number { if (a) { return 1; } else { const outer = 1; use(outer); } return ((outer: number) => outer)(1); }
export function f7(): number { if (a) { return 1; } else { const outer = 1; use(outer); } return { outer: 1 }.outer; }
export function f8(p = outer): number { if (a) { return p; } else { const outer = 1; return outer; } }
export const f9 = function h(): number { if (a) { return 1; } else { const h = 1; return h; } };
export const f10 = function h(): number { if (a) { return 1; } else { const h = 1; use(h); } return h(); };
export function f11(): number { switch (use()) { case 1: if (a) { return 1; } else { const x = 1; use(x); } case 2: const x = 2; use(x); } return 1; }
export function f12<T>(p: T): number { if (a) { return 1; } else { type T = number; const n: T = 1; return n; } }
export function f13(): number { if (a) { return 1; } else { const { x, y: [z = 2] } = { x: 1, y: [1] }; use(x, z); } { const z = 3; return z; } }
export function f14(): number { if (a) { return 1; } else { enum E { outer } use(E.outer); } return outer; }
export class C { static { if (a) { use(); } } f(): number { if (a) { return 1; } else { class C {} use(C); } return 1; } }
