declare const mark: unique symbol;
export declare const open: unique symbol;
export declare enum Shown {
    A = 0,
    B = "bigger"
}
export declare const names: {
    readonly deep: "inner";
};
export declare function plain(n: number): number;
export declare namespace plain {
    var count: string | number;
    var inner: number;
    var big: number;
    var bigger: number;
}
export declare function reserved(): void;
export declare namespace reserved {
    var _a: number;
    export var count: number;
    export { _a as default };
}
export declare function none(): void;
export declare namespace none { }
declare function main(): void;
declare namespace main {
    var count: number;
}
export default main;
export declare const arrow: {
    (a: string): string;
    /** Said of it. */
    count: string;
    early: number;
    3: number;
    "a b": number;
    inner: /*elided*/ any;
    big: number;
    0: number;
    bigger: number;
};
export declare const symbols: {
    (): number;
    [open]: number;
};
export declare const typed: {
    (): void;
    count: number;
};
export declare const held: {
    arrow: {
        (a: string): string;
        /** Said of it. */
        count: string;
        early: number;
        3: number;
        "a b": number;
        inner: /*elided*/ any;
        big: number;
        0: number;
        bigger: number;
    };
    plain: typeof plain;
};
export declare const copy: {
    (a: string): string;
    /** Said of it. */
    count: string;
    early: number;
    3: number;
    "a b": number;
    inner: /*elided*/ any;
    big: number;
    0: number;
    bigger: number;
};
export declare let changed: () => number;
declare function overloaded(a: string): void;
declare function overloaded(a: number): void;
declare namespace overloaded {
    var count: number;
}
export { overloaded };
export declare namespace Marks {
    const mark: unique symbol;
    const word = "word";
    function inside(): void;
    namespace inside {
        var count: number;
        var word: string;
    }
}
export declare const by: {
    (): number;
    [Marks.mark]: number;
    word: number;
    [mark]: number;
};
export declare function outer<T>(value: T): {
    (): number;
    count: T;
};
export type Of = typeof overloaded;
export declare const calls: {
    (): void;
    count: typeof print;
};
