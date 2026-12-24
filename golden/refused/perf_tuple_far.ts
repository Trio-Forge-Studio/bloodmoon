// An index far past the elements of a tuple: what is there, if it goes on.
// ---
type RestType<T extends unknown[]> = T[9e99];⏎type HasRest<T extends unknown[]> = RestType<T> extends undefined ? false : true;⏎type Length<T> = T extends { length: infer N extends number } ? N : never;⏎type SplitRest<T extends unknown[], Acc extends unknown[] = []> = HasRest<T> extends true ? ([...Acc, ...RestType<T>[]] extends T ? Acc : SplitRest<T, [...Acc, T[Length<Acc>]]>) : T;⏎export const a: SplitRest<[number, string]> = 1;
type RestType<T extends unknown[]> = T[9e99];⏎type HasRest<T extends unknown[]> = RestType<T> extends undefined ? false : true;⏎type Length<T> = T extends { length: infer N extends number } ? N : never;⏎type SplitRest<T extends unknown[], Acc extends unknown[] = []> = HasRest<T> extends true ? ([...Acc, ...RestType<T>[]] extends T ? Acc : SplitRest<T, [...Acc, T[Length<Acc>]]>) : T;⏎export const a: SplitRest<[number, string, ...boolean[]]> = 1;
type RestType<T extends unknown[]> = T[9e99];⏎type HasRest<T extends unknown[]> = RestType<T> extends undefined ? false : true;⏎export const a: HasRest<[number]> = 1;
export const a: [number, ...string[]][9e99] = 1;
export const a: [number, string][5000000000000000000000] = 1;
export const a: [number, string]["07"] = 1;
export const a: [number, string][1.5] = 1;
