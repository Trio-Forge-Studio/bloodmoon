export {};
declare const o: { f: any; g(): any };
// ---
(o.f)(1); (o.f)(1);
o.f!(1); o.f(1); o.f(2);
(o.f as any)(1);
((o)["f"])(1); o["f"](1);
