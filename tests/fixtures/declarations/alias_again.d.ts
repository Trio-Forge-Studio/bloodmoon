type Box<T> = {
    v: T;
};
type Two = Box<number>;
type Three<U> = Box<U>;
type Fn<T> = (x: T) => void;
type Seven = Fn<number>;
type Again<U> = Fn<U>;
type Ctor<T> = new (x: T) => void;
type Make = Ctor<number>;
type Rec<K extends string, V> = {
    [P in K]: V;
};
type Kept<V> = Rec<"a", V>;
type Each<T> = {
    [K in keyof T]: T[K][];
};
type Lists<T> = Each<T>;
type Pick<T> = T extends string ? {
    s: T;
} : never;
type Wait<T> = Pick<T>;
type First<T> = (x: T) => First<T>[];
type Second<T> = First<T>;
type Third = Second<number>;
export declare function boxes(x: Two, y: Box<number>): {
    x: Two;
    y: Box<number>;
    z: Box<number>;
};
export declare function given(x: Three<string>, y: Box<string>): {
    x: Three<string>;
    y: Box<string>;
    z: Box<string>;
};
export declare function first(y: Box<symbol>, x: Three<symbol>): {
    x: Three<symbol>;
    y: Box<symbol>;
    z: Box<symbol>;
};
export declare function calls(x: Seven, y: Fn<number>): {
    x: Seven;
    y: Fn<number>;
    z: Fn<number>;
};
export declare function again(x: Again<string>, y: Fn<string>): {
    x: Again<string>;
    y: Fn<string>;
    z: Again<string>;
};
export declare function before(y: Fn<symbol>, x: Again<symbol>): {
    x: Again<symbol>;
    y: Fn<symbol>;
    z: Again<symbol>;
};
export declare function makes(x: Make, y: Ctor<number>): {
    x: Make;
    y: Ctor<number>;
    z: Ctor<number>;
};
export declare function maps(x: Kept<number>, y: Rec<"a", number>): {
    x: Kept<number>;
    y: Rec<"a", number>;
};
export declare function each<T>(x: Lists<T>, y: Lists<{
    b: 1;
}>): {
    x: Each<T>;
    y: Each<{
        b: 1;
    }>;
};
export declare function waits<T>(x: Wait<T>, y: Pick<T>): {
    x: Pick<T>;
    y: Pick<T>;
};
export declare function leads(x: Third, y: First<number>, z: Second<number>): {
    x: Third;
    y: First<number>;
    z: Second<number>;
    a: First<number>[];
    b: First<number>[];
    c: First<number>[];
};
declare namespace Apart {
    type Call = (x: number) => void;
    type Of<T> = (x: T) => void;
}
type Called = Apart.Call;
type Given = Apart.Of<number>;
export declare function apart(x: Called, y: Apart.Call, z: Given, w: Apart.Of<number>): {
    x: Apart.Call;
    y: Apart.Call;
    z: Given;
    w: Apart.Of<number>;
};
export {};
