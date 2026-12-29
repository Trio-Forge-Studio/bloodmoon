// An alias of what another alias gives is a type of its own with its own name, and it is made
// before the one without. A conditional type goes by the first alias once it is made again.
type Box<T> = { v: T };
type Two = Box<number>;
type Three<U> = Box<U>;
type Fn<T> = (x: T) => void;
type Seven = Fn<number>;
type Again<U> = Fn<U>;
type Ctor<T> = new (x: T) => void;
type Make = Ctor<number>;
type Rec<K extends string, V> = { [P in K]: V };
type Kept<V> = Rec<"a", V>;
type Each<T> = { [K in keyof T]: T[K][] };
type Lists<T> = Each<T>;
type Pick<T> = T extends string ? { s: T } : never;
type Wait<T> = Pick<T>;
type First<T> = (x: T) => First<T>[];
type Second<T> = First<T>;
type Third = Second<number>;
export function boxes(x: Two, y: Box<number>) { return { x, y, z: os.clock() > 1 ? x : y }; }
export function given(x: Three<string>, y: Box<string>) { return { x, y, z: os.clock() > 1 ? y : x }; }
export function first(y: Box<symbol>, x: Three<symbol>) { return { x, y, z: os.clock() > 1 ? y : x }; }
export function calls(x: Seven, y: Fn<number>) { return { x, y, z: os.clock() > 1 ? y : x }; }
export function again(x: Again<string>, y: Fn<string>) { return { x, y, z: os.clock() > 1 ? y : x }; }
export function before(y: Fn<symbol>, x: Again<symbol>) { return { x, y, z: os.clock() > 1 ? x : y }; }
export function makes(x: Make, y: Ctor<number>) { return { x, y, z: os.clock() > 1 ? y : x }; }
export function maps(x: Kept<number>, y: Rec<"a", number>) { return { x, y }; }
export function each<T>(x: Lists<T>, y: Lists<{ b: 1 }>) { return { x, y }; }
export function waits<T>(x: Wait<T>, y: Pick<T>) { return { x, y }; }
export function leads(x: Third, y: First<number>, z: Second<number>) { return { x, y, z, a: x(1), b: y(1), c: z(1) }; }
namespace Apart { export type Call = (x: number) => void; export type Of<T> = (x: T) => void; }
type Called = Apart.Call;
type Given = Apart.Of<number>;
export function apart(x: Called, y: Apart.Call, z: Given, w: Apart.Of<number>) { return { x, y, z, w }; }
