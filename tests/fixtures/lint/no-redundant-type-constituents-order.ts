// rules: @typescript-eslint/no-redundant-type-constituents
// The last of each union is made first, and named last all the same.
export declare const later: "z" | 9 | [Later];
interface Early { a: number }
interface Later { z: number }
type Words = "a" | "z";
type Digits = 1 | 9;
type Pairs = [Early] | [Later];
export type A = string | Words;
export type B = number | Digits;
export type C = string & Words;
export type D = Array<Early> | Array<Later> | Pairs;
