// `...` over what gives several values at once.
declare const pairs: IterableFunction<LuaTuple<[number, string]>>;
declare function many(): LuaTuple<[number, string, boolean]>;
export const [m1, ...m2] = many();
export const [p1, ...p2] = pairs;
export const [, p3] = pairs;
export function first() {
    const [a, ...b] = wrap();
    return [a, b];
}
declare function wrap(): LuaTuple<number[]>;
