import { T } from "./shapes";
import * as A from "./shapes";
export declare const b1: {
    q: number;
};
export declare const b2: {
    q: number;
};
export declare const b3: T;
export declare const b4: {
    g: number;
    r: string;
    m(): void;
};
export declare function b10(): {
    g: number;
    r: string;
    m(): void;
    k: number;
};
export declare const b12: A.Two<A.Acc>;
export declare const b13: { [K in keyof A.Acc]?: A.Acc[K]; };
export declare const b14: Pick<A.Acc, "g">;
export declare const b15: A.Acc;
export declare const b16: {
    a: number;
    g: number;
};
export declare const b18: {
    g: number;
    only: string;
    w: undefined;
};
export declare const b20: {
    get g(): number;
    set g(v: number): any;
    get only(): string;
    set w(v: 1): any;
};
