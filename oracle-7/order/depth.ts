export {};
declare function flat<T>(x: T[] | T[][]): T;
declare const mix: string[] | string[][];
declare const mix2: number[][] | string[] | boolean[][][];
declare function setOf<T>(x: Set<T> | Set<Set<T>>): T;
declare const sets: Set<Set<number>> | Set<string>;
const f1 = flat(mix), f2 = flat(mix2), f3 = setOf(sets);
print(f1, f2, f3);
