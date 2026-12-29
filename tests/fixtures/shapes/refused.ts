type A = { items: Array<{ onUse: () => void }> };
type B = () => void;
type C = { a: any };
type E = { a: symbol };
class Dog { age = 1 }
type F = { "my dog": Dog };
type G = { m: Map<string, Promise<number>> };
type H = Array<number | undefined>;
type I = Array<unknown>;
type J = [number, ...Array<string>, number];
type K = { a: number; [key: string]: number };
type L = Model & { Head: Part };
type L2 = Part & { Name: "Door" };
interface Door extends Part { Name: "Door" }
type L3 = Door;
type M = Between<u8, 300, 400>;
type N = Between<number, number, 5>;
type O = Max<Array<string>, 1.5>;
type P = { on: RBXScriptSignal };
type Q = { method(): void };
type R = `a${string}`;
type S = object;
type T1 = typeof Dog;
type U = LuaTuple<[number, string]>;
interface V<X> { value: X; next?: V<Array<X>> }
type W = V<number>;
type X1 = Part & Script;
type Y = never;
type Z = Function;
interface One { two: Two; bad: () => void }
interface Two { one?: One }
type First = One;
type Second = Two;
type Third = { one?: number };
type Fourth = { 1?: number } & { "1"?: number };
