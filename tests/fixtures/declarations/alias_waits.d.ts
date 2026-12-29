interface Held<T> {
    held: T;
}
interface Two<A, B> {
    a: A;
    b: B;
}
declare class Room<T> {
    inside: T;
}
type Own = {
    a: string;
} & {
    b?: string;
};
type Lit<T> = {
    lit: T;
};
type Plain = Held<string>;
type Box = Held<Own>;
type Deep = Held<Box>;
type Pair = Two<Own, Box>;
type Rooms = Room<Own>;
type Many = Array<Own>;
type Short = Own[];
type Fixed = readonly Own[];
type Tup = [Own, Box];
type Wrapped = (Held<Own>);
type InLit = Lit<Own>;
type Of<T> = Held<Lit<T>>;
type Tree = Two<string, Tree | undefined>;
type Either = Held<Own> | string;
export declare const f1: () => Held<Box>;
export declare const f2: () => Held<Plain>;
export declare const f3: () => Held<Deep>;
export declare const f4: () => Held<Pair>;
export declare const f5: () => Held<Rooms>;
export declare const f6: () => Held<Many>;
export declare const f7: () => Held<Short>;
export declare const f8: () => Held<Fixed>;
export declare const f9: () => Held<Tup>;
export declare const f10: () => Held<Wrapped>;
export declare const f11: () => Held<InLit>;
export declare const f12: () => Held<Box>;
export declare const f13: () => Held<Of<string>>;
export declare const f14: () => Held<Tree>;
export declare const f15: () => Held<Either>;
export declare const parts: () => {
    box: Box;
    of: Own;
    in: Box;
    last: Tree | undefined;
    one: Box;
    each: Own;
};
export declare function generic<T>(x: Of<T>, y: Held<Of<T>>): {
    x: Of<T>;
    y: Held<Of<T>>;
    in: Lit<T>;
    more: Held<Of<T>>;
};
export declare const filled: () => {
    x: Of<Own>;
    y: Held<Of<Own>>;
    in: Lit<Own>;
    more: Held<Of<Own>>;
};
export {};
