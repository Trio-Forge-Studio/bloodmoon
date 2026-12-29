declare const value: object;
declare const either: CFrameConstructor | typeof Map;
class Own {}
// ---
value instanceof Own;
value instanceof CFrame;
value instanceof print;
value instanceof either;
function test<T extends CFrameConstructor | typeof Own>(made: T) { return value instanceof made; } // differs: as TypeScript 7.1 judges it
const made = print; value instanceof made;
class Shaped { static own = 1; x = 1; } print(Shaped.prototype);
class Shaped { x = 1; } print(Shaped.prototype.x);
class Shaped { x = 1; } print(Shaped["prototype"]);
class Shaped { x = 1; } print((Shaped).prototype);
declare const own: { prototype: number }; print(own.prototype, own["prototype"], own?.prototype);
declare function made(): { prototype: number }; print(made().prototype);
declare const own: { prototype: number }; own.prototype = 1;
declare const two: [number, string]; print(two.length);
declare const two: [number, string]; print(two["length"]);
declare const two: [number, string]; const key = "length"; print(two[key]);
declare const two: LuaTuple<[number, string]>; print(two.length);
declare const two: [number, string] | undefined; print(two?.length, two!.length);
declare const two: [number, string] | { length: number }; print(two.length);
function test<T extends [number, string]>(two: T) { return two.length; }
declare const two: { length: number }; print(two.length);
class Own2 { static f() { return this.prototype; } }
declare const own: { a: { prototype: number }[] }; print(own.a[0].prototype, own["a"][0].prototype);
interface I { prototype: number; a: I; f(this: I): void } const own: I = { prototype: 1, a: undefined!, f() { print(this.prototype, this.a.prototype); } };
