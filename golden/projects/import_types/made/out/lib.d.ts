export interface Box<T> {
    v: T;
}
export type Kind = "a" | "b";
export declare const value = 1;
export declare function f(): number;
export declare namespace N {
    type T = number;
    const x = 1;
    namespace M {
        interface U {
            q: string;
        }
    }
}
export declare enum E {
    A = 0,
    B = 1
}
export declare const enum Small {
    One = 1
}
export declare class C {
    a: number;
    static s: string;
}
export default class D {
    d: number;
}
type Hidden = 1;
export declare const hidden: Hidden;
export type G<T> = T extends string ? 1 : 2;
export interface Rec {
    next?: import("./lib").Rec;
    all: Array<import("./lib").Rec>;
}
export type OfRec = import("./lib").Rec["all"];
export {};
