// A type for each pair of a thousand and a thousand strings, three times: more than one statement may make, which is an error of the first of
// the two files alone, whichever checker comes to it.
type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";
export type Number3 = `${Digit}${Digit}${Digit}`;
export type Pair<A, B> = A extends string ? { a: A; b: B } : never;
export type All<T, C> = T extends { a: infer A; b: infer B } ? { [K in Number3]: [A, B, C, K] }[Number3] : never;
export declare const first: [All<Pair<Number3, 1>, 1>, All<Pair<Number3, 2>, 1>, All<Pair<Number3, 3>, 1>];
print(first[0], first[1], first[2]);
