// `tuples_infer` with iterators that are given, and a class whose methods do not call each other without end.
declare const shortIterator: IterableFunction<LuaTuple<[boolean]>>;
declare const lab: IterableFunction<LuaTuple<[boolean, number]>>;
declare const lab2: IterableFunction<LuaTuple<[boolean, number]>>;
declare const lab3: IterableFunction<LuaTuple<[boolean, number]>>;
declare const lab4: IterableFunction<LuaTuple<[boolean, number]>>;
export function a() {
    for (const tuple of shortIterator) { print(tuple.size()); break; }
    for (const t of lab) print(t);
    const [[x]] = lab2;
    let y: boolean, z: number;
    [[y, z]] = lab3;
    return [x, y, z, ...lab4];
}
for (; pcall(() => 1); ) { break; }
export function b() {
    const [ok, value] = pcall((q: string) => q.size(), "x");
    if (!ok) return error(value);
    return value + 1;
}
const swap = <A, B>(a: A, b: B) => $tuple(b, a);
export const [c, d] = swap(1, "a");
export const e = swap(1, "a")[0].size();
export class K { m(): LuaTuple<[number, string]> { return $tuple(1, this.n()[0] + ""); } n(): LuaTuple<[number, string]> { return $tuple(2, "n"); } static s = () => $tuple(1, 2); }
export const k = new K().n()[1];
export const [k1] = K.s();
namespace N { export function t() { return $tuple(1, 2); } }
export const [n1, n2] = N.t();
export const obj = { t() { return $tuple(1); }, u: () => $tuple(1), v: function () { return $tuple(2); } };
export const o1 = obj.t()[0] + obj.u()[0] + obj.v()[0];
export const w = [swap(1, 2)].map((t) => t[0]);
