import made from "./functions";
export declare const q: {
    f: (x: number) => number;
    g: (x: number) => number;
};
export declare const q2: {
    f: (x: number) => number;
    g: typeof import("./functions").M.g;
    a: ((x: number) => number)[];
    u: ((x: number) => number) | undefined;
};
export declare const q3: {
    N: (x: number) => number;
};
export declare const q4: {
    me: (x: number) => {
        me: /*elided*/ any;
        x: number;
    };
};
export declare const q5: (x: number) => {
    me: /*elided*/ any;
    x: number;
};
export declare const q6: {
    gen: <T>(x: T) => T;
};
export declare const q7: {
    made: typeof made;
};
