declare const n: number | undefined;
declare const s: string | undefined;
declare const b: boolean;
declare function nothing(): void;
declare function get(): number | undefined;
declare let m: number | undefined;
enum E { Zero, One }
// ---
function t0() { if (0) print(1); }
function t1() { if (1) print(1); }
function t2() { if (2) print(1); }
function t3() { while (1) { break; } }
function t4() { while (true) { break; } }
function t5() { if ("") print(1); }
function t6() { if ("a") print(1); }
function t7() { if (``) print(1); }
function t8() { if (`a`) print(1); }
function t9() { if (`${n}`) print(1); }
function t10() { if ([]) print(1); }
function t11() { if ({}) print(1); }
function t12() { if (() => 1) print(1); }
function t13() { if (function () {}) print(1); }
function t14() { if (undefined) print(1); }
function t15() { if (void 0) print(1); }
function t16() { if (nothing()) print(1); }
function t17() { if (!nothing()) print(1); }
function t18() { return nothing() || 1; }
function t19() { return nothing() && 1; }
function t20() { return nothing() ? 1 : 2; }
function t21() { for (; nothing();) {} }
function t22() { do {} while ({}); }
function t23() { return !{}; }
function t24() { return !""; }
function t25() { return !2; }
function t26() { return {} || 1; }
function t27() { return "a" || b; }
function t28() { return "" && b; }
function t29() { return b && {}; }
function t30() { return b && {} && 1; }
function t31() { if (b ? 2 : "a") print(1); }
function t32() { if (b ? 2 : "") print(1); }
function t33() { if (b ? 2 : n) print(1); }
function t34() { if ((({}))) print(1); }
function t35() { if ({} as unknown) print(1); }
function t36() { if (E.One) print(1); }
function t37() { if (new Map()) print(1); }
function t38() { return n ?? 1; }
function t39() { return 1 ?? 2; }
function t40() { return "a" ?? 2; }
function t41() { return {} ?? 2; }
function t42() { return undefined ?? 2; }
function t43() { return (n + "") ?? 2; }
function t44() { return (n === 1) ?? 2; }
function t45() { return !n ?? 2; }
function t46() { return (n || s) ?? 2; }
function t47() { return (n && s) ?? 2; }
function t48() { return (n ?? s) ?? 2; }
function t49() { return n ?? s ?? 2; }
function t50() { return n ?? 1 ?? 2; } // differs: as TypeScript 7.1 judges it
function t51() { return n ?? undefined ?? 2; } // missed: TypeScript 7.1 takes it
function t52() { return n ?? (1 ?? 2); }
function t53() { return n ?? undefined; }
function t54() { return get() ?? 1; }
function t55() { return (m = n) ?? 1; }
function t56() { return (m! += 1) ?? 1; }
function t57() { return (m ??= 1) ?? 1; } // missed: TypeScript 7.1 refuses it
function t58() { return (b ? n : 1) ?? 1; }
function t59() { return (b ? 2 : 1) ?? 1; }
function t60() { return (n as number) ?? 1; }
function t61() { return `${n}` ?? 1; }
function t62() { return (() => 1) ?? 1; }
function t63() { return typeof n ?? 1; }
function t64() { return -1 ?? 1; }
function t65() { return new Map() ?? 1; }
function t66() { return m!++ ?? 1; }
function t67() { return true ?? 1; }
function t68() { m ||= 1; m &&= 2; m ??= 3; }
function t69() { return (print(1), n) ?? 1; }
function t70() { return (print(1), 2) ?? 1; }
async function t71() { return (await Promise.resolve(n)) ?? 1; }
function t72() { return b || undefined; }
function t73() { return b || undefined || 1; }
function t74() { return b || (undefined && 1); }
function t75() { if (E.Zero) print(1); }
function t76() { if (E.One) print(E.One); }
function t77() { if (b && E.One) print(1); }
function t78() { const e = E.One as E; if (e) print(1); }
function t79() { if (E["One"]) print(1); }
function t80() { return E.One ? 1 : 2; }
