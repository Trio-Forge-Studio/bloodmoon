export type Lost = Missing;
export type Deep = Missing.Inner.Most;
export type Known = Enum.KeyCode.Nowhere;
export type Filled = Missing<string>;
export type Part = Exclude<"a" | "b", "a" | Missing>;
export type Same = Exclude<Missing, "a">;
export type Held = ReadonlyArray<Missing>;
export type Loose = any;
export interface Box {
    lost: Missing;
    list: Missing[];
    pair: [
        Missing,
        number
    ];
    method(value: Missing): Missing;
    [key: number]: Missing;
}
export declare function make(): Missing;
export declare function same<T>(value: T): T;
export declare const lost: Lost;
export declare const box: Box;
export declare const held: Held;
