interface B {
    n: string;
}
interface A {
    n: number;
}
export declare const spread: {
    n: number;
} | {
    n: string;
};
export declare const after: {
    n: number;
    m: number;
} | {
    n: string;
    m: number;
};
export declare function made(y: B | A): {
    n: number;
    k: boolean;
} | {
    n: string;
    k: boolean;
};
export {};
