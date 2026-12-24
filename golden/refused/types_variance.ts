declare function print(...args: unknown[]): void;
class Box<T> { constructor(public v: T) {} set(v: T) { this.v = v; } map<U>(f: (t: T) => U) { return new Box(f(this.v)); } }
class Fn<T> { f!: (t: T) => void; }
class Inv<T> { f!: (t: T) => T; }
class Free<T> { x = 1; }
class Meth<T> { m(t: T) {} }
class Two<A, B> { a!: A; b!: (b: B) => void; }
class Tree<T> { v!: T; kids: Tree<T>[] = []; up?: Tree<T>; }
class Nest<T> { f!: Fn<T>; }
class Nest2<T> { f!: Fn<Fn<T>>; }
class Hid<T> { private v!: T; }
class HidF<T> { private v!: (t: T) => void; }
class Sub<T> extends Fn<T> { y = 1; }
interface IFn<T> { (t: T): void; }
interface IProp<T> { f: (t: T) => void; g(t: T): void; }
interface List<T> { head: T; tail: List<T>; each(f: (t: T) => void): void; }
declare const fnN: Fn<number>; declare const fnU: Fn<number | string>;
declare const invN: Inv<number>; declare const invU: Inv<number | string>;
declare const freeN: Free<number>; declare const methN: Meth<number>; declare const methU: Meth<number | string>; declare const methS: Meth<string>;
declare const two: Two<number, number | string>; declare const two2: Two<number | string, number>;
declare const treeN: Tree<number>; declare const treeU: Tree<number | string>;
declare const nestN: Nest<number>; declare const nestU: Nest<number | string>; declare const nest2N: Nest2<number>; declare const nest2U: Nest2<number | string>;
declare const hidN: Hid<number>; declare const hidU: Hid<number | string>; declare const hidFN: HidF<number>; declare const hidFU: HidF<number | string>;
declare const subN: Sub<number>; declare const subU: Sub<number | string>;
declare const ifN: IFn<number>; declare const ifU: IFn<number | string>; declare const ipN: IProp<number>; declare const ipU: IProp<number | string>;
declare const listN: List<number>; declare const listU: List<number | string>;
declare const mapN: Map<string, number>; declare const mapU: Map<string, number | string>; declare const mapK: Map<string | number, number>;
declare const setN: Set<number>; declare const setU: Set<number | string>; declare const arrN: number[]; declare const arrU: (number | string)[];
declare const proN: Promise<number>; declare const proU: Promise<number | string>;
// ---
const a1: Fn<number> = fnU;
const a2: Fn<number | string> = fnN;
const a3: Inv<number> = invU;
const a4: Inv<number | string> = invN;
const a5: Free<string> = freeN;
const a6: Meth<number> = methU;
const a7: Meth<number | string> = methN;
const a8: Meth<string> = methN;
const a9: Two<number | string, number> = two;
const b1: Two<number, number | string> = two2;
const b2: Tree<number | string> = treeN;
const b3: Tree<number> = treeU;
const b4: Nest<number> = nestU;
const b5: Nest<number | string> = nestN;
const b6: Nest2<number> = nest2U;
const b7: Nest2<number | string> = nest2N;
const b8: Hid<number | string> = hidN;
const b9: Hid<number> = hidU;
const c1: HidF<number | string> = hidFN;
const c2: HidF<number> = hidFU;
const c3: Fn<number> = subU;
const c4: Fn<number | string> = subN;
const c5: IFn<number> = ifU;
const c6: IFn<number | string> = ifN;
const c7: IProp<number> = ipU;
const c8: IProp<number | string> = ipN;
const c9: List<number | string> = listN;
const d1: List<number> = listU;
const d2: Map<string, number | string> = mapN;
const d3: Map<string, number> = mapU;
const d4: Map<string, number> = mapK;
const d5: Map<string | number, number> = mapN;
const d6: Set<number | string> = setN;
const d7: Set<number> = setU;
const d8: (number | string)[] = arrN;
const d9: number[] = arrU;
const e1: Promise<number | string> = proN;
const e2: Promise<number> = proU;
const e3: Box<number | string> = new Box<number>(1);
const e4: Box<number> = new Box<number | string>(1);
new Box(1).map(x => `${x}`).map(s => s.size()).v;
const e5: Array<Fn<number>> = [fnU];
const e6: { x: Fn<number | string> } = { x: fnN };
function e7<T extends number>(x: Fn<T>) {} e7(fnU); e7(fnN);
function e8<T>(x: Box<T>, y: Box<T>) { return x; } e8(new Box(1), new Box("a"));
