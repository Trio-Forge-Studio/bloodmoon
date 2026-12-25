// ---
class Wide { constructor(v: string | number) { print(v); } } class Narrow { constructor(v: string) { print(v); } } let f: new (v: string | number) => object = Narrow; f = Wide; let w: typeof Wide = Narrow; w = Wide;
class Wide { constructor(v: string | number) { print(v); } } class Other { constructor(v: boolean) { print(v); } } let w: typeof Wide = Other; w = Wide;
class Cell<T> { set(v: T): void { print(v); } get(): T { return undefined!; } } declare function open<T>(c: Cell<T>): T; declare const one: { set(v: string | number): void; get(): string }; const a: never = open(one);
class Sink<T> { set(v: T): void { print(v); } } declare function sink<T>(a: Sink<T>, b: Sink<T>): T; declare const two: { set(v: string): void }; declare const three: { set(v: number): void }; const b: never = sink(two, three);
class Gen<T> { constructor(public v: T) {} } declare function both<T>(k: typeof Gen<T>): T; declare const g: new (v: string) => Gen<string | number>; const d: never = both(g);
class Gen<T> { constructor(v: T) { print(v); } } declare function made<T>(k: typeof Gen<T>, l: typeof Gen<T>): T; declare const g: new (v: string) => Gen<string>; declare const h: new (v: number) => Gen<number>; const d: never = made(g, h);
interface Maker<T> { new (v: T): object } declare function make<T>(m: Maker<T>, n: Maker<T>): T; declare const m: new (v: string) => object; declare const n: new (v: number) => object; const c: never = make(m, n);
class A { constructor(f: (v: string) => void) { print(f); } } class B { constructor(f: (v: string | number) => void) { print(f); } } let a: typeof A = B; a = A; let b: typeof B = A; b = B;
abstract class Wide { constructor(v: string | number) { print(v); } } abstract class Narrow { constructor(v: string) { print(v); } } let w: typeof Wide = Narrow; w = Wide; const n: abstract new (v: 1) => object = Narrow; print(n);
class Wide { private constructor(v: string | number) { print(v); } static f() { let w: typeof Wide = Narrow; w = Wide; } } class Narrow { constructor(v: string) { print(v); } }
