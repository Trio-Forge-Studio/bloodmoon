// rules: @typescript-eslint/no-non-null-assertion
declare const a: { b?: { c?: number }; d?: () => number } | undefined;
export const all = [a!, a!.b, a!.b!.c, (a!)!, a?.b!.c, a!.d!(), a!["b"], a as unknown];
a!.b = {};
let later!: number;
class A { field!: number; }
