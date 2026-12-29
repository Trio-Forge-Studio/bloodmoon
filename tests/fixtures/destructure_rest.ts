declare const xs: number[];
declare const triple: [number, string, boolean];
declare const text: string;
declare const names: Set<string>;
declare const counts: Map<string, number>;
declare const point: { x: number; y: string; z?: boolean };
declare const which: "x" | "y";
declare function items(): IterableFunction<number>;
declare function steps(): Generator<number, void, unknown>;

// Lists, by index.
const [x1, ...x2] = xs;
const [...x3] = xs;
const [, , ...x4] = triple;
const [n1, ...[n2, n3 = 4, ...n4]] = [1, 2, 3];
print(x1, x2, x3, x4, n1, n2, n3, n4);

// Everything else goes on from where it stopped.
const [c1, , ...c2] = text;
const [s1, s2, ...s3] = names;
const [...s4] = names;
const [, k1, ...k2] = counts;
const [i1, , i2] = items();
const [i3, ...i4] = items();
const [...i5] = items();
const [g1, g2, ...g3] = steps();
const [, ...g4] = steps();
print(c1, c2, s1, s2, s3, s4, k1, k2);
print(i1, i2, i3, i4, i5, g1, g2, g3, g4);

// Objects.
const { x, ...others } = point;
const { x: ox, y: oy, ...left } = point;
const { [which]: o1, ...o2 } = point;
const { "y": o3, ...o4 } = point;
const { ...all } = point;
const { deep: { inner, ...d1 } = { inner: 1, more: 2 } } = { deep: undefined as { inner: number; more: number } | undefined };
print(x, others, ox, oy, left, o1, o2, o3, o4, all, inner, d1);

// Places that exist already.
let a: number, rest: number[], bag: { y: string; z?: boolean }, words: string[];
const box = { list: [0], at: { y: "" } as { y: string } };
[a, ...rest] = xs;
[a, ...box.list] = xs;
[a, ...[box.list[0], ...rest]] = xs;
({ x: a, ...bag } = point);
({ x: a, ...box.at } = point);
[...words] = names;
[a, , ...rest] = items();
({ x: a } = point);
({ x: a = 2 } = { x: undefined as number | undefined });

// Parameters and loops.
function takes([first, ...tail]: number[], { x, ...more }: { x: number; y: string }, ...[last, ...ending]: number[]) {
    return [first, tail, x, more, last, ending];
}
export const arrow = (...[p, ...q]: [number, ...string[]]) => q;
for (const [head, ...body] of [xs]) print(head, body);
for (const { x, ...body } of [point]) print(x, body);
for ([a, ...rest] of [xs]) print(a);
print(takes([1, 2], { x: 3, y: "z" }, 4, 5), a, rest, bag, words, box);
