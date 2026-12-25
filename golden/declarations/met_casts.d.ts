export declare const cast: {
    n: 11;
    m: -12;
};
export declare let after_cast: "a" | 11;
export declare let after_minus: "b" | 12;
export declare const said: {
    n: 13;
};
export declare let after_said: "c" | 13;
export declare const deep: {
    f: (x: 14) => {
        y: 15;
    };
}[];
export declare let after_param: "d" | 14;
export declare let after_result: "e" | 15;
export declare const lists: {
    a: (11 | "a")[];
    b: (12 | "b")[];
    c: (13 | "c")[];
    d: (14 | "d")[];
    e: (15 | "e")[];
};
type Maker = new (...args: any[]) => object;
export declare function mix<T extends Maker>(base: T): {
    new (...args: any[]): {
        one: number;
    };
} & T;
export declare function mix_again<T extends Maker>(base: T): {
    new (...args: any[]): {
        two: number;
    };
} & T;
export declare const mixed: {
    new (...args: any[]): {
        one: number;
    };
} & {
    new (): {
        three: number;
    };
};
export declare const mixed_twice: {
    new (...args: any[]): {
        two: number;
    };
} & {
    new (...args: any[]): {
        one: number;
    };
} & {
    new (): {
        three: number;
    };
};
export declare function made<T extends new (...args: any[]) => {
    four: 4;
}>(base: T): {
    one: number;
} & {
    four: 4;
};
export {};
