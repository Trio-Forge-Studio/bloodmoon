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
[a, b] = pair() as LuaTuple<[number, number | undefined]>;
[a, b] = plain as [number, string | number];
[a, o.a] = pair() as unknown as LuaTuple<[number, number | undefined]>;
[a] = plain as [number, number];
[, a] = plain as [number, number | undefined];
[n, n] = plain as [number, number];
[a = 1, b] = plain as [number | undefined, number];
({ a } = obj as { a: number | undefined });
({ a: b } = obj as { a: number | string });
({ a: o.a } = obj as { a: number | undefined });
({ a = 1 } = obj as { a: number | undefined });
({ a } = more as { a: number });
({ x: { y: a } } = deep as { x: { y: number | undefined } });
({} = obj as { a: number | undefined });
print(a, b, n, a!);
