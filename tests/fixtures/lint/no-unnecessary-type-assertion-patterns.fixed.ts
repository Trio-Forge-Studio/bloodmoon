// rules: @typescript-eslint/no-unnecessary-type-assertion
// fixes differ: without the assertion the names of the pattern are taken for less than they were
declare function pair(): LuaTuple<[number, number]>;
declare const plain: [number, number];
declare const obj: { a: number };
declare const more: { a: number; c: string };
declare const deep: { x: { y: number } };
let a: number | undefined;
let b: string | number;
let n: number;
const o: { a?: number } = {};
[a, b] = pair();
[a, b] = plain;
[a, o.a] = pair();
[a] = plain;
[, a] = plain as [number, number | undefined];
[n, n] = plain;
[a = 1, b] = plain;
({ a } = obj);
({ a: b } = obj);
({ a: o.a } = obj);
({ a = 1 } = obj);
({ a } = more as { a: number });
({ x: { y: a } } = deep);
({} = obj as { a: number | undefined });
print(a, b, n, a);
