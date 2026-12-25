interface Held<T> {
    held: T;
}
type Box = Held<{
    a: 1;
}>;
type Num = Held<number>;
type List = string[];
type Fixed = readonly number[];
type Two = [string, number];
declare function first(x: Box): Box;
declare function last(x: Box): Box;
declare function num(x: Num, y: Held<number>): Held<number>;
declare function list(x: List): string[];
declare function numbers(x: Fixed): Fixed;
declare function pair(x: Two): Two;
type Late = Held<boolean>;
declare function before(x: Held<string>, y: Named): Held<string>;
type Named = Held<string>;
declare function plain(x: Held<string>): Held<string>;
export declare const made: {
    first: typeof first;
    last: typeof last;
    num: typeof num;
    list: typeof list;
    numbers: typeof numbers;
    pair: typeof pair;
    before: typeof before;
    plain: typeof plain;
};
export declare const late: Late | Held<boolean>;
export declare const wide: (Num | string)[];
export {};
