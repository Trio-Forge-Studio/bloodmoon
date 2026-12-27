declare enum Side {
    Left = 0,
    Right = 1
}
export declare const seen: "idle" | "walk";
export declare const loose: "idle" | "walk";
export declare const held: number;
export declare const made: string;
export declare const same: "idle" | "walk";
export declare const asked: number;
export declare const plain = 1;
export declare const typed = 1;
export declare const side: Side;
export declare const sides: Side;
export declare const some: string;
export declare const both = 1;
export declare const given: 2;
export declare let later: number;
export declare const back: number;
export declare const several: string;
export declare const list: (number | "idle" | "walk")[];
export declare class Held {
    static readonly asked: number;
    readonly plain = 1;
    readonly seen: "idle" | "walk";
    open: string;
}
export declare const parts: {
    asked: number;
    plain: number;
    seen: "idle" | "walk";
};
export declare function gives(): string;
export declare const kept: 1;
export declare let stays: true;
export declare const maybe: 1;
export declare const wholes: Side[][];
export declare const halves: NonNullable<"idle" | "walk">[];
export declare const texts: readonly [string, 1];
export declare const first: string;
export declare const second = 1;
export declare const third: string;
export declare const fourth = "a";
export declare const fifth: string;
export declare const sixth: "idle" | "walk";
export {};
