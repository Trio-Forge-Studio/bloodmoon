interface Left {
    left: 1;
}
interface Right {
    right: 1;
}
interface Pair<A, B> {
    first(value: A): void;
    first(value: A, count: number): A;
    second?(value: B): void;
    some?<T extends A>(value: T): T;
    field: (value: A) => void;
}
declare const pairs: {
    of: Pair<Left, Right> | Pair<Left, Left>;
};
export type First = {
    it: (typeof pairs.of)["first"];
};
export declare const taken: {
    first: (typeof pairs.of)["first"];
    some: (typeof pairs.of)["some"];
    second: (typeof pairs.of)["second"];
    field: (typeof pairs.of)["field"];
};
export declare const first: {
    (value: Left): void;
    (value: Left, count: number): Left;
}, some: (<T extends Left>(value: T) => T) | undefined, second: ((value: Right) => void) | ((value: Left) => void) | undefined, field: (value: Left) => void;
interface Itself<A, B> {
    me(value: A): this;
    other: B;
}
export declare const named: (value: Left) => Left, told: (value: Left) => void, read: ((value: Left) => Left) | ((value: Left) => Left), over: {
    (value: Left): Left;
    (value: Left, count: number): Left;
} | {
    (value: Left): Left;
    (value: Left, count: number): Left;
}, one: ((value: Left) => void) | ((value: Left) => void), me: ((value: Left) => Itself<Left, Right>) | ((value: Left) => Itself<Left, Left>), above: {
    (value: Left): void;
    (value: Left, count: number): Left;
}, maybe: {
    (value: Left): void;
    (value: Left, count: number): Left;
} | undefined;
export {};
