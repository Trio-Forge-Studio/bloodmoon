// Signatures of different symbols are tried as they stand, those of one from the last declaration.
export {};
interface U { on<A extends unknown[]>(name: string, f: (who: Instance, ...args: A) => void): void; pick(v: unknown): number }
interface L { on<A extends unknown[]>(name: string, f: (...args: A) => void): void; pick(v: unknown): string }
declare const both: U & L;
declare const turned: L & U;
interface B { (v: unknown): string }
interface O extends B { (v: unknown): number }
declare const own: O;
interface T { (v: unknown): string }
interface T { (v: unknown): number }
declare const twice: T;
declare const f: { (v: unknown): number } & { (v: unknown): string };
// ---
both.on<[string]>("a", (who, id) => { print(who.size()); });
both.on<[string]>("a", (who, id, more) => { print(who); }); // wording: as TypeScript 7.1 says it
turned.on<[string]>("a", (id) => { print(id.Name); });
turned.on<[string]>("a", (who, id) => { print(who); });
both.on<[string]>(1, (who) => {}); // wording: as TypeScript 7.1 says it
const x: string = both.pick(1);
const x: number = turned.pick(1);
const x: string = own(1);
const x: string = twice(1);
const x: string = f(1);
