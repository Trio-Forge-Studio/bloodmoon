export interface Other {
    o: 1;
}
export interface Al<T extends 'x' | "y"> {
    v: T;
    w: 'x';
}
export declare const s1: {
    a: number;
};
export declare namespace N {
    interface T {
        t: 1;
    }
    const v = 1;
    namespace M {
        type U = 1 | "u";
    }
}
export declare enum E {
    A = 0,
    B = 1
}
