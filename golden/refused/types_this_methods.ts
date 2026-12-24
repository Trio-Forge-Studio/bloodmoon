// Methods whose own signature asks for the members of `this` that fit something.
// ---
type Ex<T, U> = { [K in keyof T]: T[K] extends U ? K : never }[keyof T]; interface T { a: Part; b: string; c?: Part; f: () => void; get<K extends Ex<this, Part> = Ex<this, Part>>(k: K): this[K]; } declare const t: T; export const r: string = t.get("a"); t.get("c");
// ---
type Ex<T, U> = { [K in keyof T]: T[K] extends U ? K : never }[keyof T]; interface T { a: Part; b: string; f: () => void; get<K extends Ex<this, Callback>>(k: K): this[K]; } declare const t: T; export const r: string = t.get("f"); t.get("b");
// ---
type Ex<T, U> = { [K in keyof T]: T[K] extends U ? K : never }[keyof T]; interface T { a: Part; b: string; get<K extends Ex<this, string | Part>>(k: K): this[K]; } declare const t: T; export const r: number = t.get("b"); t.get("get");
// ---
type Ex<T, U> = { [K in keyof T]: T[K] extends U ? K : never }[keyof T]; interface T { a: Part; b: string; get<K extends Ex<this, (k: never) => unknown>>(k: K): this[K]; } declare const t: T; export const r: string = t.get("get"); // differs: the return type, and the constraint is not reported
// ---
type Ex<T, U> = { [K in keyof T]: T[K] extends U ? K : never }[keyof T]; interface T { a: Part; b: string; get<K extends Ex<this, {}>>(k: K): this[K]; } declare const t: T; export const r: number = t.get("b"); t.get("get");
// ---
type Ex<T, U> = { [K in keyof T]: T[K] extends U ? K : never }[keyof T]; interface T { a: Part; b: string; get(k: Ex<this, Part>): Part; all(): Ex<this, Part>; } declare const t: T; export const r: string = t.get("a"); export const s: number = t.all();
// ---
type Ex<T, U> = { [K in keyof T]: T[K] extends U ? K : never }[keyof T]; declare class T { a!: Part; b: string; get<K extends Ex<this, Part>>(k: K): this[K]; } declare const t: T; export const r: string = t.get("a"); t.get("b");
// ---
type Ex<T, U> = { [K in keyof T]: T[K] extends U ? K : never }[keyof T]; class T { a!: Part; b = ""; get<K extends Ex<this, Part>>(k: K): this[K] { return this[k]; } } export const r: string = new T().get("a"); new T().get("b");
// ---
type Ex<T, U> = { [K in keyof T]: T[K] extends U ? K : never }[keyof T]; interface T { a: Part; b: string; get<K extends keyof this & Ex<this, Part>>(k: K, v: this[K]): K; } declare const t: T; export const r: number = t.get("a", 1); t.get("b", "");
// ---
type Ex<T, U> = { [K in keyof T]: T[K] extends U ? K : never }[keyof T]; interface B<P> { get<K extends Ex<this, P>>(k: K): this[K]; on(k: Ex<this, P>): P; } interface T extends B<string> { a: Part; b: string } declare const t: T; export const r: number = t.get("b"); t.get("a"); export const s: 0 = t.on("b"); t.on("get");
