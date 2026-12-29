// Each `Later` is made before its `Early`, so what goes by when types were made has them the wrong way round.
export {};
declare const later: LaterProps | LaterClass | LaterThen | LaterCall | "z" | -1 | 5 | `z${string}`;
interface EarlyProps {
	early: number;
}
interface LaterProps {
	later: number;
}
declare class EarlyClass {
	private own: number;
	protected near: number;
}
declare class LaterClass {
	private own: number;
	protected near: number;
}
interface EarlyThen {
	then(this: EarlyProps, done: () => void): void;
}
interface LaterThen {
	then(this: LaterProps, done: () => void): void;
}
interface EarlyCall {
	call(): void;
}
interface LaterCall {
	call(): void;
	call(this: void, n: number): void;
}
interface Holder {
	a: EarlyProps;
	z: LaterProps;
}
declare const holder: Holder;
declare const key: "a" | "z";
declare const both: EarlyClass | LaterClass;
declare const waits: EarlyThen | LaterThen;
declare const called: EarlyCall | LaterCall;
declare const sent: Generator<number, void, EarlyProps> | Generator<string, void, LaterProps>;
declare const by: { [k: `a${string}` | `z${string}`]: number };
// ---
print(both.own);
print(both.near);
print(both["own"]);
const { own } = both;
async function f() { return await waits; } // differs: as TypeScript 7.1 judges it
async function f() { return waits; } // differs: as TypeScript 7.1 judges it
for (const n of sent) print(n);
const [n] = sent;
print([...sent]);
holder[key] = 1;
function f<K extends "a" | "z">(k: K) { holder[k] = 1; }
function f<T, U>(u: U, t: T, k: keyof (T | U)) { const n: number = k; }
function f<T, U>(u: U, t: T, k: string) { const n: keyof (T | U) = k; }
const n: number = by;
type X = [1][-1 | 5];
type X = [1][5 | -1];
function f<T extends EarlyClass | LaterClass>(x: T["own"]) {}
called.call();
function* f(): Generator<number, void, EarlyProps> | Generator<string, void, LaterProps> { const n: string = yield 1; }
print(Enum.KeyCode.ButtonR2.Name, Enum.KeyCode.Q.Name);⏎declare const v: { readonly [action: string]: Enum.KeyCode["Name"] };⏎const x: number = v;
declare const v: { [action: string]: "z" | "a"; [place: number]: "z" };⏎const x: number = v;
declare const v: { all: Enum.KeyCode["Name"]; one: Array<"z" | "a"> };⏎const x: number = v; // wording: as TypeScript 7.1 says it
declare const v: [Enum.KeyCode["Name"], { one: "z" | "a" }];⏎const x: number = v; // wording: as TypeScript 7.1 says it
async function f() { for await (const n of sent) print(n); }
declare const slow: AsyncGenerator<number, void, EarlyProps> | AsyncGenerator<string, void, LaterProps>; async function f() { for await (const n of slow) print(n); }
declare const slow: AsyncGenerator<number, void, EarlyProps> | AsyncGenerator<string, void, LaterProps>; async function* f(): AsyncGenerator<number | string> { yield* slow; }
async function* f() { yield waits; } // differs: as TypeScript 7.1 judges it
