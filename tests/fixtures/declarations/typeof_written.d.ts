export declare class Box<T> {
    held: T;
}
export type Either = Value | number;
export type Value = typeof value;
export declare const value: [string, Held[]];
export type Held = Box<Either>;
export declare function first(either: Either): Held | undefined;
export declare const again: Either;
