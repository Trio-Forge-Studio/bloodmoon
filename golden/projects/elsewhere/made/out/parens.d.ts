export declare const pub: {
    p: {
        q: number;
    };
};
export type Al = {
    p: {
        q: number;
    };
};
export interface If {
    a: number;
}
type Hid = {
    p: 1;
};
export declare const q: {
    e: (typeof pub)["p"];
    f: Al["p"];
    g: keyof Al;
    h: keyof typeof pub;
    i: Al["p"]["q"];
    j: (keyof Al)[];
    k: ({
        a: 1;
    })["a"];
    l: keyof ({
        a: 1;
    });
    n: Hid["p"];
    o: (Al);
    r: readonly (Al)[];
    s: (Al)[];
};
export declare const q2: {
    e: (typeof pub)["p"];
    f: Al["p"];
    g: keyof Al;
    h: keyof typeof pub;
    i: Al["p"]["q"];
    j: (keyof Al)[];
    k: ({
        a: 1;
    })["a"];
    l: keyof ({
        a: 1;
    });
    n: Hid["p"];
    o: (Al);
    r: readonly (Al)[];
    s: (Al)[];
};
export type G<T> = {
    a: (T)["length" & keyof T];
    b: keyof (T);
};
export declare const q3: {
    x: typeof q;
};
export declare function f(): {
    e: (typeof pub)["p"];
    f: Al["p"];
    g: keyof Al;
    h: keyof typeof pub;
    i: Al["p"]["q"];
    j: (keyof Al)[];
    k: ({
        a: 1;
    })["a"];
    l: keyof ({
        a: 1;
    });
    n: Hid["p"];
    o: (Al);
    r: readonly (Al)[];
    s: (Al)[];
};
export declare const q4: {
    a: never;
    b: typeof Symbol.iterator | "byte" | "find" | "format" | "gmatch" | "gsub" | "lower" | "match" | "rep" | "reverse" | "split" | "sub" | "upper" | "_nominal_String" | "size";
};
export declare const q5: (x: Al["p"], y: keyof Al) => Hid["p"];
export {};
