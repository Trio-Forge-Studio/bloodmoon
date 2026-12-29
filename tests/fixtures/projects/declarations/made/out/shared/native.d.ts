/* Written by hand. */
// Its Luau is beside it.
import Counter, { step as by, type Limits, } from "./counter";
import type { Vector } from "@rbxts/maid";
import * as all from "./counter";
import shapes = require("./shapes/index");
import "./effects";
/** The least and the most. */
export type Range = readonly [
    low: number,
    high?: number
]; // on one line
export type Shape = {
    kind: "circle";
    radius: number;
} | {
    kind: 'square';
    side: number;
};
export type Pick2<T, K extends keyof T = keyof T> = {
    readonly [P in K as `get${string & P}`]-?: () => T[P];
};
export type Inner<T> = T extends Array<infer U> ? U : T extends (...args: infer A) => infer R ? [
    A,
    R
] : never;
export type Far = import("./counter").Limits | typeof import("./counter");
declare const hidden: unique symbol;
export declare const LOW = 0, HIGH = -10, NAME: "native", other: typeof hidden;
export declare let count: number;
export interface Handle<T extends defined = Counter> extends Limits, Record<string, unknown> {
    // What it holds.
    value: T; /* always */
    get size(): number;
    set size(value: number);
    (this: void, ...rest: Array<T>): T;
    new <U>(from: U): Handle<U & defined>;
    method?<U>(callback: (value: T) => U, { a, b, }?: {
        a: number;
        b: number;
    }): asserts value is T;
    [hidden]: true;
    readonly [index: number]: T;
}
export declare abstract class Native<in out T> extends Counter implements Handle2 {
    private constructor();
    private readonly secret;
    protected static readonly total: number;
    readonly kind = "native";
    private hide(): void;
    abstract open(at?: Range): this is Native<T>;
    get handle(): Handle;
    set handle(value);
    static [name: string]: unknown;
}
interface Handle2 {
}
declare enum Level {
    Low,
    High = 5,
    Top = High | 8,
    Name = "name"
}
export declare const enum Side {
    Left,
    Right = "right"
}
export { Level, Level as Height, };
export * as again from "./counter";
export { step } from "./counter";
export declare function run(): void;
export declare function run(this: Counter, fast: boolean): asserts this;
export declare namespace native.deep {
    const inner: number;
    /** Inside. */
    export function f(): Counter;
    namespace Empty { }
}
declare global {
    /** Everyone has it. */
    const NATIVE_VERSION: string;
    interface Window2 {
        limits: Limits;
    }
}
export default Native;
// The end.
