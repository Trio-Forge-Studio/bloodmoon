export declare const twice: <T>(x: T) => <T_1>(y: T_1) => readonly [T, T_1];
export declare const thrice: <T>(x: T) => <T_1>(y: T_1) => <T_2>(z: T_2) => readonly [T, T_1, T_2];
export declare function made<T>(x: T): {
    held: T;
    map: <T_1>(y: T_1) => T_1;
    put<T_1, U extends T_1>(y: T_1, z: U): T;
};
export declare class Box<T> {
    readonly value: T;
    inner: <T_1>(x: T_1) => T_1;
    both: (x: T) => <T_1>(y: T_1) => T;
    constructor(value: T);
    map<T>(f: <T>(x: T) => T): <T_1>(x: T_1) => T_1;
    mapped<U>(f: (x: T) => U): <T_1>(g: (x: U) => T_1) => (x: U) => T_1;
}
export declare const plain: <T>(x: <T_1>(y: T_1) => T_1) => <T_1>(y: T_1) => T_1;
export declare const beside: {
    a: <T>(x: T) => T;
    b: <T>(x: T[]) => T[];
};
export declare const compose: <T>(f: (x: T) => void) => {
    x: (x: T) => void;
    y: <T_1 extends string, K = T_1>(x: T_1, k: K) => T_1;
};
export declare const given: <T>(x: T, y: {
    f<T_1>(z: T_1): T_1;
    g: new <T_1>(z: T_1) => T_1;
}) => {
    f<T_1>(z: T_1): T_1;
    g: new <T_1>(z: T_1) => T_1;
};
export declare const again: <T>(x: T) => {
    f<T_1>(z: T_1): T_1;
    g: new <T_1>(z: T_1) => T_1;
};
export declare const defaults: <T>(x: T, y?: <T_1>(z: T_1) => T_1) => <T_1>(z: T_1) => T_1;
export interface Kept<T> {
    f: <T>(x: T) => T;
}
export declare const wide: <T>(x: T) => <T_1>(y: T_1[]) => T_1[];
export declare const T_1: <T_1>(a: T_1) => <T>(x: T) => <T_2>(y: T_2) => T_1;
