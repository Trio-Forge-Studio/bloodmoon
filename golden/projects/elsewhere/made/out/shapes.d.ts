export declare const key: unique symbol;
interface Hidden {
    a: number;
}
export declare const hid: Hidden;
declare const inner: {
    q: number;
};
export declare const viaInner: typeof inner;
export declare function mk(): {
    q: number;
};
export type T = {
    x: typeof inner;
};
export interface Acc {
    get g(): number;
    set g(v: number);
    readonly r: string;
    m(): void;
}
export declare const acc: Acc;
export declare const bySym: {
    [key]: number;
    z: number;
};
export declare class Cs {
    [key]: number;
}
declare const own: unique symbol;
export declare const byOwn: {
    [own]: number;
};
export type Two<A> = {
    [K in keyof A]: A[K];
};
export declare const clsAcc: {
    a: number;
    get g(): number;
    set g(v: number): any;
};
export interface Held {
    get l(): Array<number>;
    set l(v: Array<number>);
    get r(): Array<string>;
    set w(v: Array<1>);
    get two(): (number);
    set two(v: number);
}
export declare const held: Held;
export declare const heldType: {
    get l(): Array<number>;
    set l(v: Array<number>): any;
    get r(): Array<string>;
    set w(v: Array<1>): any;
};
export {};
