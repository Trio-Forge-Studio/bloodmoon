let u: unknown;
let n: number | undefined;
declare const f: (() => number) | undefined;
const o: { a?: string; b: string | undefined } = { b: "b" };
// ---
u! = undefined;
(u)! = f?.();
u! = 1;
n! = undefined;
n! = f?.();
o.a! = undefined;
o.b! = "c";
o.a! ??= undefined;
o.b! ||= f?.();
n! += 1;
[n!] = [undefined];
({ a: n! } = { a: f?.() });
for (n! of [undefined]) {}
(n! satisfies unknown) = undefined;
(n satisfies unknown) = "a";
(n satisfies unknown) += "a";
(u satisfies unknown) += 1;
(n satisfies unknown) ??= "a";
function g<T>(x: T) { x! = undefined; }
u!++;
u! -= 1;
(u satisfies unknown)++;
(o.b satisfies unknown) += 1;
(o.b satisfies unknown)! += 1;
o.b! ??= 1;
(o.b satisfies unknown)++;
