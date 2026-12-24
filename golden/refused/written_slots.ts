export {};
declare const n: number; declare const s: string; declare const b: boolean; declare const u: unknown; declare const nums: number[]; declare const maybe: number[] | undefined;
declare const o: { a: number; b: string; c?: number; f: boolean; list: number[] }; declare const on: { a: number; in: { x: number; y?: number } } | undefined; declare const k: "a" | "b"; declare const ka: "a" | "c";
// ---
o?.a = 1;
o?.a++;
o?.a += 1;
o!.a = 1;
on!.a = 1;
on?.in.x = 1;
on?.in!.x = 1;
(on?.in)!.x = 1;
(on?.in).x = 1;
[o?.a] = [1];
[o.a] = [1];
[o?.list[0]] = [1];
o?.list[0] = 1;
({ ...o?.a } = o);
for (o?.a of nums) {}
o[k] = 1;
o[k] = "a";
o[ka] = 1;
o[ka] += 1;
o[ka]++;
o[ka] = undefined;
o[k] = undefined!;
[o[k]] = [1];
[o[ka]] = [1];
o.b &= 1;
b | n;
true & false;
o.f |= b;
for (const x of maybe) {}
for (const x of maybe!) { print(x); }
for (const x of undefined) {}
for (const x of b ? nums : undefined) {}
for (const x of (undefined as unknown as string[] | undefined)) {}
let v = b; v &= b;
let v = b; v ^= n;
let t = "a"; t -= 1;
o?.f | b;
for (print() of nums) {} // differs: whether the number fits what is no place
for (1 of nums) {} // differs: whether the number fits what is no place
on?.a++;
--on?.a;
for (const x of on) {}
for (const x of u) {}
