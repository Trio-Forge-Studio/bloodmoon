import { N9 } from "./strings";
export declare const m1: {
    z: {
        "\u00E9": 1;
        "B-": 3;
        "a-\n": 4;
        16: 5;
        1.5: 6;
        "x\"y": 7;
        "x'y": 8;
        "'": 9;
        "p": 1;
        "q": 2;
        ["r"]: 3;
        ["s"]: 4;
        ["t-"]: 5;
        "m-"(a: "x"): "y";
        readonly "o-"?: 1;
        get "g-"(): "x";
        [3]: 1;
        [-1]: 1;
        [""]: 1;
        "new"(): 1;
        "constructor": 2;
    };
};
export declare const m2: (a: {
    "b-": 1;
    "c-": 2;
    "d": 3;
}, x: "y", b_1?: "z" | undefined) => {
    "e-": "x";
};
export declare const m3: {
    'k-': number;
    "l-": number;
    m: number;
    16: number;
    é: number;
    "o-": number;
};
export declare const m4: import("./strings").Sq;
export declare const m5: {
    a: import("./strings").Sq;
    b: import("./strings").Sq["a"];
    c: Array<"x">;
    d: "a" extends "b" ? "c" : "d";
    e: { [K in "p" as "q"]: K; };
    f: keyof {
        "a-": 1;
    };
    g: (v: unknown) => v is "x";
    h: new (a: "x") => "y";
};
export declare const m6: {
    'b-': "x";
};
export declare const m7: {
    'c-': "x";
};
export declare const m8: {
    a: {
        "b-": "x";
    };
    'b-': "x";
    f: (x: "x") => "y";
};
export declare const m9: N9;
export declare const m10: {
    'b-': "x";
};
export declare const m11: "x" | "y";
export declare const m12: {
    'b-': "x";
}[];
export declare const m13: <T extends "x">(a: T, b: Record<T, "y">) => T;
export declare const m14: (this: {
    "b-": "x";
}, a: "x") => {
    'b-': "x";
};
export declare const m15: {
    a: number;
    'b-': "x";
    b: import("./strings").Sq;
};
