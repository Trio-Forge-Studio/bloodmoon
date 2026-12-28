// Why one type does not fit another, in the lines below the message.
export {};
interface Point { x: number; y: number; }
interface Named { name: string; at: Point; }
interface Many { a: 1; b: 2; c: 3; d: 4; e: 5; f: 6; }
interface Weak { a?: number; b?: string; }
interface Calls { run: (n: number) => string; }
interface Deep { one: { two: { three: number } }; }
interface Lists { items: Array<string>; }
interface Box<T> { value: T; }
interface Index { [key: string]: number; }
interface Loud { kind: "loud"; volume: number; }
interface Quiet { kind: "quiet"; reason: string; }
class Secret { private hidden = 1; shown = 2; }
class Other { private hidden = 1; shown = 2; }
class Guarded { protected inner = 1; }
declare function take<T>(value: T): void;
declare const text: string;
declare const count: number;
declare const either: string | number;
declare const maybe: string | undefined;
declare const readonlyList: ReadonlyArray<number>;
declare const pair: [number, string];
declare const list: Array<number>;
// ---
take<Point>({ x: 1 } as { x: number }); // differs: as TypeScript 7.1 judges it
take<Many>({} as { z: 1 }); // differs: as TypeScript 7.1 judges it
take<Many>({} as { a: 1; b: 2; z: 1 }); // differs: as TypeScript 7.1 judges it
take<Point>({} as { x: string; y: number });
take<Named>({} as { name: string; at: { x: number; y: string } });
take<Named>({} as { name: string; at: { x: number } });
take<Deep>({} as { one: { two: { three: string } } });
take<Deep>({} as { one: { two: {} } });
take<Point>({} as { x?: number; y: number });
take<Weak>({} as { c: number });
take<Weak>(text);
take<Calls>({} as { run: (n: string) => string });
take<Calls>({} as { run: (n: number) => number });
take<Calls>({} as { run: () => number });
take<Calls>({} as { run: (a: number, b: number) => string });
take<(n: number) => string>({} as (n: number) => number);
take<(n: number) => string>({} as (n: string) => string);
take<() => void>(text);
take<() => { a: number }>({} as () => { a: string });
take<() => { a: number }>({} as () => {});
take<{ f(): { a: number } }>({} as { f(): { a: string } });
take<{ f(n: number): { a: number } }>({} as { f(n: number): { a: string } });
take<new () => Point>({} as new () => { x: string; y: number });
take<new () => Point>(text);
take<Lists>({} as { items: Array<number> });
take<Array<string>>(list);
take<Array<Point>>({} as Array<{ x: number }>);
take<Box<string>>({} as Box<number>);
take<Box<Box<string>>>({} as Box<Box<number>>);
take<Array<number>>(readonlyList); // differs: as TypeScript 7.1 judges it
take<[number, number]>(pair);
take<[number]>(pair);
take<[number, string, boolean]>(pair);
take<[number, number]>(list);
take<Array<number>>(pair);
take<[Point]>({} as [{ x: number }]);
take<string>(either);
take<string>(maybe);
take<string>(count);
take<"a" | "b">(text);
take<"left" | "right">("lefd");
take<"left">("up");
take<boolean>(text);
take<number>(true);
take<number | string>(true);
take<1 | 2>(3);
take<Point | undefined>({} as { x: number }); // differs: as TypeScript 7.1 judges it
take<Point | Named>({} as { x: number });
take<Loud | Quiet>({} as { kind: "loud"; volume: string });
take<Loud | Quiet>({} as { kind: "loud" });
take<Point & Named>({} as Point);
take<Secret>(new Other());
take<Secret>({} as { hidden: number; shown: number });
take<{ hidden: number }>(new Secret());
take<Guarded>({} as { inner: number });
take<{ inner: number }>(new Guarded());
take<Index>({} as { a: string });
take<Index>({} as Point);
take<Index>({} as { [key: string]: string });
take<{ [key: number]: string }>(list);
function generic<T>(value: T) { take<T>(1); }
function bounded<T extends string>(value: T) { take<T>("a"); }
function other<T, U>(value: T) { take<U>(value); }
function reads<T extends Point>(value: T) { take<Named>(value); }
let place: Point = {} as { x: number };
let deep: Deep = {} as { one: { two: { three: string } } };
place = {} as { x: string; y: number };
let place: Point; text satisfies number;
({} as { x: number }) satisfies Point; // differs: as TypeScript 7.1 judges it
