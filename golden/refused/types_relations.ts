interface Point { x: number; y: number }
interface Named { name: string; age?: number }
interface Weak { a?: number; b?: string }
interface Box<T> { value: T }
interface Sink<T> { put: (value: T) => void }
interface Both<T> { get: () => T; put: (value: T) => void }
interface Method<T> { put(value: T): void }
type Shape = { kind: "circle"; radius: number } | { kind: "square"; size: number };
type Dict = { [key: string]: number };
type List = { [index: number]: string };
type Id<T> = { id: T };
declare const point: Point;
declare const named: Named;
declare const maybe: Point | undefined;
declare const text: string;
declare const count: number;
declare const flag: boolean;
declare const shape: Shape;
declare const either: string | number;
declare const pair: [number, string];
declare const numbers: number[];
declare const locked: readonly number[];
declare function take(p: Point): void;
declare function takeWeak(p: Weak): void;
declare function takeText(p: string): void;
declare function over(p: string): string;
declare function over(p: number): number;
declare const boxText: Box<string>;
declare const boxAny: Box<string | number>;
declare const sinkText: Sink<string>;
declare const sinkAny: Sink<string | number>;
declare const bothText: Both<string>;
declare const bothAny: Both<string | number>;
declare const methodText: Method<string>;
declare const methodAny: Method<string | number>;
// ---
{ const a: Point = {}; print(a); }
{ const a: Point = { x: 1 }; print(a); }
{ const a: Point = { x: 1, y: "a" }; print(a); }
{ const a: Point = { x: 1, y: 2, z: 3 }; print(a); }
{ const a: Named = { name: "a", aeg: 1 }; print(a); }
{ const a: { p: Point } = { p: { x: 1, y: 2, z: 3 } }; print(a); }
{ const a: { p: Point } = { p: { x: 1 } }; print(a); }
{ const a: { p: { q: { r: number } } } = { p: { q: { r: "a" } } }; print(a); }
{ const more = { x: 1, y: 2, z: 3 }; const a: Point = more; print(a); }
{ const more = { p: { x: 1, y: 2, z: 3 } }; const a: { p: Point } = more; print(a); }
{ const a: Point = named; print(a); }
{ const a: Point = 5; print(a); }
{ const a: number = point; print(a); }
{ const a: Point = maybe; print(a); } // wording: the lines that say why
{ const a: Point | undefined = { x: 1 }; print(a); }
{ const a: Point | undefined = named; print(a); }
{ const a: Weak = { c: 1 }; print(a); }
{ const a: Weak = point; print(a); }
{ const a: Weak = named; print(a); }
{ const a: Weak = "text"; print(a); }
{ const a: Weak = {}; print(a); }
{ const a: Weak = () => ({ a: 1 }); print(a); }
{ takeWeak(point); }
{ take({ x: 1 }); } // wording: the lines that say why
{ take({ x: 1, y: 2, z: 3 }); }
{ take({ x: 1, y: "a" }); }
{ take(named); } // wording: the lines that say why
{ takeText(count); }
{ takeText(1); }
{ takeText(maybe); } // wording: the lines that say why
{ const a: string = 1; print(a); }
{ const a: "a" | "b" = "c"; print(a); }
{ const a: "apple" | "pear" = "appel"; print(a); }
{ const a: "a" | undefined = "b"; print(a); }
{ const a: "a" = text; print(a); }
{ const a: 1 = 2; print(a); }
{ const a: boolean = 1; print(a); }
{ const a: true = false; print(a); }
{ const a: string = either; print(a); } // wording: the lines that say why
{ const a: number[] = ["a"]; print(a); }
{ const a: number[] = [1, "a", 2, "b"]; print(a); }
{ const a: number[][] = [[1], ["a"]]; print(a); }
{ const a: Point[] = [{ x: 1, y: 2 }, { x: 1 }]; print(a); }
{ const a: Point[] = [{ x: 1, y: 2, z: 3 }]; print(a); }
{ const a: number[] = pair; print(a); } // wording: the lines that say why
{ const a: (number | string)[] = pair; print(a); }
{ const a: number[] = locked; print(a); } // wording: how a type is shown
{ const a: readonly number[] = numbers; print(a); }
{ const a: [number, number] = [1]; print(a); } // wording: the lines that say why
{ const a: [number, number] = [1, 2, 3]; print(a); } // wording: the lines that say why
{ const a: [number, number] = [1, "a"]; print(a); }
{ const a: [number, number] = numbers; print(a); } // wording: the lines that say why
{ const a: [number, string?] = [1]; print(a); }
{ const a: [number, string?] = pair; print(a); }
{ const a: [number, ...string[]] = pair; print(a); }
{ const a: [number, ...number[]] = pair; print(a); } // wording: the lines that say why
{ const a: [number] = {}; print(a); }
{ const a: number[] = {}; print(a); }
{ const a: Shape = { kind: "circle", radius: 1 }; print(a); }
{ const a: Shape = { kind: "circle", size: 1 }; print(a); }
{ const a: Shape = { kind: "circle", radius: "a" }; print(a); }
{ const a: Shape = { kind: "circle", radius: 1, size: 1 }; print(a); }
{ const a: Shape = { kind: "oval", radius: 1 }; print(a); }
{ const a: Shape = { kind: "circle" }; print(a); } // wording: how a type is shown
{ const a: Shape = { radius: 1 }; print(a); } // wording: how a type is shown
{ const kind = shape.kind; const a: { kind: "circle" | "square" } = { kind }; print(a); }
{ const a: { kind: "circle" } = shape; print(a); } // wording: how a type is shown
{ const a: { kind: "circle" | "square" } = shape; print(a); }
{ const a: { on: true; v: number } | { on: false; v: number } = { on: flag, v: 1 }; print(a); }
{ const a: { on: true; v: number } | { on: false; v: string } = { on: flag, v: 1 }; print(a); } // wording: how a type is shown
{ const a: Dict = { a: 1, b: "b" }; print(a); }
{ const a: Dict = { a: 1, b: 2 }; print(a); }
{ const a: Dict = point; print(a); } // wording: the lines that say why
{ const given = { a: 1 }; const a: Dict = given; print(a); }
{ const given = { a: "a" }; const a: Dict = given; print(a); } // wording: the lines that say why
{ const a: List = ["a"]; print(a); }
{ const a: List = { 0: "a", 1: 1 }; print(a); }
{ const a: List = { a: "a" }; print(a); }
{ const a: Box<string> = boxAny; print(a); } // wording: the lines that say why
{ const a: Box<string | number> = boxText; print(a); }
{ const a: Sink<string> = sinkAny; print(a); }
{ const a: Sink<string | number> = sinkText; print(a); } // wording: the lines that say why
{ const a: Both<string> = bothAny; print(a); } // wording: the lines that say why
{ const a: Both<string | number> = bothText; print(a); } // wording: the lines that say why
{ const a: Method<string> = methodAny; print(a); }
{ const a: Method<string | number> = methodText; print(a); }
{ const a: Id<number> = { id: "a" }; print(a); }
{ const a: () => void = () => 1; print(a); }
{ const a: () => number = () => "a"; print(a); }
{ const a: () => number = () => { return "a"; }; print(a); } // wording: how a type is shown
{ const a: () => Point = () => ({ x: 1 }); print(a); }
{ const a: () => Point = () => ({ x: 1, y: 2, z: 3 }); print(a); }
{ const a: (x: number) => void = (x: string) => print(x); print(a); } // wording: how a type is shown
{ const a: (x: number) => void = (x: number, y: number) => print(x, y); print(a); } // wording: how a type is shown
{ const a: (x: number) => void = (x: number, y?: number) => print(x, y); print(a); }
{ const a: (x: number, y: number) => void = (x: number) => print(x); print(a); }
{ const a: (x: number | string) => void = (x: number) => print(x); print(a); } // wording: how a type is shown
{ const a: (x: number) => void = (x: number | string) => print(x); print(a); }
{ const a: (...x: number[]) => void = (x: number, y: number) => print(x, y); print(a); }
{ const a: (x: number) => void = (...x: string[]) => print(x.size()); print(a); } // wording: how a type is shown
{ const a: (f: (x: string) => void) => void = (f: (x: string | number) => void) => f(1); print(a); } // wording: how a type is shown
{ const a: (f: (x: string | number) => void) => void = (f: (x: string) => void) => f(""); print(a); }
{ const a: number = () => 1; print(a); }
{ const a: (x: string) => string = over; print(a); }
{ const a: (x: boolean) => string = over; print(a); } // wording: how a type is shown
{ const a: { (x: string): string; (x: number): number } = over; print(a); }
{ const a: <T>(x: T) => T = (x: number) => x; print(a); } // wording: how a type is shown
{ const f = <T>(x: T) => x; const a: (x: number) => number = f; print(a); }
{ const f = <T>(x: T) => x; const a: (x: number) => string = f; print(a); } // wording: how a type is shown
{ const f = <T extends string>(x: T) => x; const a: (x: number) => number = f; print(a); } // wording: how a type is shown
{ const f = <A, B>(x: A, y: B): A => x; const a: <T>(x: T, y: T) => T = f; print(a); }
{ const a: object = 1; print(a); }
{ const a: object = point; print(a); }
{ const a: object = "a"; print(a); }
{ const a: {} = 1; print(a); }
{ const a: {} = undefined; print(a); }
{ const a: unknown = undefined; print(a); }
{ const a: { a?: number } = { a: undefined }; print(a); }
{ const a: { a: number } = {} as { a?: number }; print(a); } // wording: how a type is shown
{ const a: { a: number | undefined } = {} as { a?: number }; print(a); } // wording: how a type is shown
{ const a: { a: number | undefined } = {}; print(a); }
{ const a: { x: number } & { y: number } = { x: 1 }; print(a); } // wording: how a type is shown
{ const a: { x: number } & { y: number } = { x: 1, y: 2 }; print(a); }
{ const a: { x: number } & { y: number } = { x: 1, y: 2, z: 3 }; print(a); }
{ const a: { x: number } & { y: number } = point; print(a); }
{ const a: Point = {} as { x: number } & { y: number }; print(a); }
{ const a: Point = {} as { x: number } & { y: string }; print(a); } // wording: how a type is shown
{ let a = point; a = { x: 1 }; print(a); }
{ let a = point; a = { x: 1, y: 2, z: 3 }; print(a); }
{ let a = { x: 1 }; a = { x: "a" }; print(a); }
{ let a = { x: 1 }; a = { y: 1 }; print(a); }
{ let a = [{ x: 1 }, { y: 2 }]; a = [{ x: 1, y: 1 }]; print(a); } // wording: the lines that say why
{ const a = [{ x: 1 }, { y: 2 }]; const b: number = a[0]; print(b); } // wording: the lines that say why
{ const a = flag ? { x: 1 } : { y: 2 }; const b: number = a.x; print(b); } // wording: the lines that say why
{ const f = (): Point => ({ x: 1 }); print(f); }
{ const f = (): Point => { return { x: 1 }; }; print(f); }
{ const f = (): Point => { return { x: 1, y: 2, z: 3 }; }; print(f); }
{ const f = (p: Point = { x: 1 }) => p; print(f); }
{ const f = (): Point => { return named; }; print(f); }
{ const f = <T>(x: T): string => x; print(f); }
{ const f = <T extends string>(x: T): string => x; print(f); }
{ const f = <T extends string>(x: string): T => x; print(f); } // wording: the lines that say why
{ const f = <T extends U, U>(x: T): U => x; print(f); }
{ const f = <T, U>(x: T): U => x; print(f); } // wording: the lines that say why
{ const f = <T extends Point>(): T => ({ x: 1, y: 2 }); print(f); } // wording: the lines that say why
{ const f = <T extends Point>(x: T): Point => x; print(f); }
{ const f = <T extends Point>(x: T): { x: string } => x; print(f); } // wording: how a type is shown
{ print(point as Named); } // wording: the lines that say why
{ print(point as { x: number }); }
{ print(point as { x: number; y: number; z: number }); }
{ print(point as { x: string }); } // wording: how a type is shown
{ print({ x: 1 } as Point); }
{ print({ x: "a" } as Point); } // wording: the lines that say why
{ print(text as "a"); }
{ print("a" as "b"); }
{ print(1 as string); }
{ print(either as string); }
{ print(numbers as string[]); } // wording: the lines that say why
{ print(shape as { kind: "circle"; radius: number }); }
{ print(shape as { kind: "oval" }); } // wording: how a type is shown
{ print({ x: 1 } satisfies Point); } // wording: the lines that say why
{ print({ x: 1, y: 2, z: 1 } satisfies Point); }
{ print(1 satisfies string); }
{ print(text === 1); }
{ print(text === "a"); }
{ print(shape.kind === "oval"); }
{ print(shape.kind === "circle"); }
{ print(point === named); }
{ print(point === undefined); }
{ print(flag === 1); }
{ print(either === flag); }
{ print(numbers === pair); }
{ print(count === maybe); }
{ switch (shape.kind) { case "oval": break; } }
{ switch (count) { case "a": break; } }
{ print(point === { x: 1, y: 2 }); }
{ print(numbers !== [1]); }
{ const a = {}; print(a as Point); }
{ const a = { x: 1 }; const b: Point | undefined = a; const c: Point = a; print(b, c); }
{ const a: {} = flag; const b: { [key: string]: unknown } = flag; const c: object = flag; print(a, b, c); } // wording: how a type is shown
{ const f = (): Point => flag ? named : { x: 1, y: "a" }; print(f); }
{ function f(): number { return flag ? 1 : flag ? "a" : 2; } print(f); }
{ async function f(): Promise<number> { return flag ? "a" : 2; } print(f); }
{ const a: Point = named; const b: Point = named; print(a, b); }
