import { Renamed } from "./barrel";
export declare const d: {
    a: import("./lib").Other;
    b: typeof import("./lib");
    c: typeof import("./lib").s1;
    d: import("./lib").Al<"x">;
    e: (import("./lib").Other)[];
    f: import("./lib").Other["o"];
    g: import("./barrel").Renamed;
    h: import("./lib").N.T;
    i: typeof import("./barrel");
    j: import("./lib").Al<import("./lib").E extends 1 ? "x" : "y">;
};
export declare const e: (a: import("./lib").Other) => import("./lib").Other;
export declare const f: {
    a: import("./lib").Other;
    b: typeof import("./lib");
    c: typeof import("./lib").s1;
    d: import("./lib").Al<"x">;
    e: import("./lib").Other;
    f: import("./lib").N.T;
    g: typeof import("./lib").N.v;
    h: import("./lib").N.M.U;
    i: import("./lib").E;
    j: import("./lib").E.A;
    k: typeof import("./lib").E;
};
export declare const o: Renamed;
