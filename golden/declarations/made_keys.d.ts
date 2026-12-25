declare const word: "x" | "y";
declare const some: string;
declare const count: number;
export declare const o1: {
    [some]: number;
};
export declare const o2: {
    [count]: number;
    b: string;
};
export declare const o3: {
    [word]: number;
};
export declare const o4: {
    [x: string]: number;
};
export declare const o5: {
    [x: number]: number;
    t: number;
    "t-t": number;
    [-1]: number;
    4: number;
    "5": number;
    f: number;
    "g-g": number;
    'h-h': number;
    "i-i": number;
};
declare enum En {
    A = 0,
    B = "b",
    C = "c-c",
    D = -4
}
export declare const o6: {
    0: number;
    b: number;
    "c-c": number;
    [-4]: number;
};
export interface I {
    [En.A]: 1;
    ["lit"]: 2;
}
export declare const o7: {
    "\uD83D\uDE00": number;
    é: number;
    a·b: number;
    ａ: number;
    "\u00E9-": number;
    "1": number;
    '2': number;
};
export declare const o8: {
    'it\'s': number;
    'q"q': number;
    'a\\b': number;
    'n\nn': number;
    "d'd": number;
    "e\"e": number;
    'b\\"b': number;
};
export declare const o9: {
    "new"(): number;
};
export declare const o10: {
    new: number;
    delete(): number;
    default: number;
};
export declare function f(): {
    [some]: number;
    z: boolean;
};
export declare function g(): void;
export declare namespace g {
    var ok: number;
}
export {};
