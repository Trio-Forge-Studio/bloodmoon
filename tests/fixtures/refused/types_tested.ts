declare const pn: Promise<number>;
declare const f: () => boolean;
declare const g: (() => boolean) | undefined;
declare const b: boolean;
declare const o: { f: () => boolean; q?: () => boolean; p: { f: () => boolean } };
declare const o2: { f: () => boolean };
function u(): unknown { return 1; }
function v() {}
// ---
function t0() { if (f) print(1); }
function t1() { if (f) f(); }
function t2() { if (f) { print(o.f); } }
function t3() { if (g) print(1); }
function t4() { if (b && f) print(1); }
function t5() { if (b && f) f(); }
function t6() { if (f && b) print(1); }
function t7() { if (f && b) f(); }
function t8() { if (f || b) print(1); }
function t9() { if (b || f) print(1); }
function t10() { if (f && f()) print(1); }
function t11() { const x = f ? 1 : 2; }
function t12() { const x = f ? f() : 2; }
function t13() { const x = f && b; }
function t14() { const x = f && f(); }
function t15() { const x = f || b; }
function t16() { const x = f ?? b; }
function t17() { const x = b && f; }
function t18() { const x = !f; }
function t19() { if (!f) print(1); }
function t20() { while (f) print(1); }
function t21() { if (o.f) print(1); }
function t22() { if (o.f) o.f(); }
function t23() { if (o.f) o2.f(); }
function t24() { if (o.p.f) o.f(); }
function t25() { if (o.q) print(1); }
function t26() { if (o.f && o2.f()) print(1); }
function t27() { if (o.f && o.f()) print(1); }
function t28() { if (pn) print(1); }
function t29() { if (pn) pn.cancel(); }
function t30() { if (b && pn) print(1); }
function t31() { if (o) print(1); }
function t32() { if (() => 1) print(1); }
function t33() { if ((f)) print(1); }
function t34() { if ((f) && f()) print(1); }
function t35() { if (f) print({ f }); }
function t36() { if (f) { const h = () => f; } }
function t37() { function w(): number | undefined {} }
function t38() { function w(): number | undefined { if (b) return 1; } }
function t39() { function w(): void | number {} }
function t40() { function w(): undefined {} }
function t41() { function w(): unknown {} }
function t42() { function w(): undefined { if (b) return; } }
function t43() { if (v) print(1); }
function t44() { if (b) { if (f) print(1); } }
function t50() { if (f || b) f(); }
function t51() { if (b && (f || b)) f(); }
function t52() { if (b && (f || b)) print(1); }
function t53() { if ((b || f) && b) print(1); }
function t54() { const x = (f && b) ? 1 : 2; }
function t55() { const x = (f && b) ? f : 2; }
function t56() { if (o.p.f && b && o.p.f()) print(1); }
function t57() { if (o["f"]) print(1); }
function t58() { if (f!) print(1); }
function t59() { if (f as unknown) print(1); }
