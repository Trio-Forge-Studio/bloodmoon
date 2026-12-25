export declare const i1: {
    a: import("../lib").Other;
    b: typeof import("../lib");
    c: typeof import("../lib").s1;
    d: import("../lib").Al<"x">;
    e: (import("../lib").Other)[];
    f: import("../lib").Other["o"];
    g: import("../barrel").Renamed;
    h: import("../barrel").N.T;
    i: typeof import("../barrel");
    j: import("../lib").Al<import("../lib").E extends 1 ? "x" : "y">;
};
export declare const i2: (a: import("../lib").Other) => import("../lib").Other;
export declare const i3: {
    a: import("../lib").Other;
    b: typeof import("../lib");
    c: typeof import("../lib").s1;
    d: import("../lib").Al<"x">;
    e: (import("../lib").Other)[];
    f: import("../lib").Other["o"];
    g: import("../barrel").Renamed;
    h: import("../barrel").N.T;
    i: typeof import("../barrel");
    j: import("../lib").Al<import("../lib").E extends 1 ? "x" : "y">;
};
export interface Own {
    a: 1;
}
export declare const i4: {
    a: import("./imp").Own;
    b: typeof import("./imp");
};
