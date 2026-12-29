export interface Sq {
    a: 'x';
}
export declare const n1: {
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
export declare const n2: (a: {
    "b-": 1;
    "c-": 2;
    "d": 3;
}, ...b: [x: "y", "z"?]) => {
    "e-": "x";
};
export declare const n3: {
    'k-': number;
    "l-": number;
    m: number;
    16: number;
    é: number;
    "o-": number;
};
export declare const n4: import("./strings").Sq;
export declare const n5: {
    a: import("./strings").Sq;
    b: Sq["a"];
    c: Array<"x">;
    d: "a" extends "b" ? "c" : "d";
    e: { [K in "p" as "q"]: K; };
    f: keyof {
        "a-": 1;
    };
    g: (v: unknown) => v is "x";
    h: new (a: "x") => "y";
};
export declare function n6(a?: {
    "b-": "x";
}, b?: "x" | "y"): {
    'b-': "x";
};
export declare function n7(a: {
    'b-': 'x';
}): {
    'c-': 'x';
};
export declare class N8 {
    a: {
        "b-": "x";
    };
    'b-': 'x';
    m(x: {
        'b-': 'x';
    }): {
        'b-': "x";
    };
    static 's-': number;
    f: (x: "x") => "y";
}
export type N9 = {
    'b-': 'x';
    b: import('./strings').Sq;
};
export declare const n10: {
    'b-': 'x';
};
export declare const n11: "x" | "y";
export declare const n12: {
    'b-': "x";
}[];
export declare const n13: <T extends "x">(a: T, b: Record<T, "y">) => T;
export declare const n14: (this: {
    "b-": "x";
}, a: "x") => {
    'b-': "x";
};
