// What an index signature that is read-only or for a pattern does not allow.
export {};
interface Names { readonly [name: string]: number; readonly [at: number]: number }
interface Open { [name: string]: number }
interface Paths { readonly [path: `${string}/${string}`]: number }
declare const names: Names;
declare const either: Names | Open;
declare const paths: Paths;
declare const mine: Open & { readonly own: number };
declare const key: string;
// ---
names.a = 1;
names["b"] = 1;
names[key] = 1;
names[1]++;
names.a += 1;
[names.a] = [1];
({ k: names["k"] } = { k: 1 });
either.a = 1;
paths["a/b"] = 1;
paths[`${key}/b`] = 1;
mine["own"] = 1;
mine.other = 1;
paths[key];
