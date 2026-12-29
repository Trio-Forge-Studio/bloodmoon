import type { Base, Copies, Either, Itself, Leaf, Marked, Ping, Pong, Rec } from "@rbxts/bound";
export declare function copies<T extends Copies<T>>(t: T, leaf: Leaf): T;
export declare const based: <T extends Base<T>>(t: T) => string;
export declare const counted: <T extends Rec<T>>(t: T) => number;
export declare class Keeps<T extends Copies<T>> {
    private readonly of;
    constructor(of: T);
    get(): string;
}
export declare function itself<S extends Itself<S>>(b: Itself<S>, s: S): (number[] | (() => string))[];
export declare const never: (b: Itself<never>) => number[];
export declare const marked: <S extends Marked<S>>(b: Marked<S>, s: S) => number;
export declare function several<S extends Ping<S> & Pong<S>>(p: Ping<S>, q: Pong<S>, s: S): number;
export declare const either: (e: Either<never>) => number;
export declare const made: <S extends Itself<S>>(s: S, b: Itself<S>) => boolean;
