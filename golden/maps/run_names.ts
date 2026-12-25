const some = "a" as string;
const count = 1 as number;
declare const N: { k: string };
export const a = { [some]: 1, [count]: "x", b: 2 };
export const c = {
    /** doc */
    [ N . k ]: { [some]: 1 }, d: 1,
    [some](x: number) { return x; },
} as const;
export function f(p: string) { return { [p]: 1 }; }
export class K {
    [some] = 1;
    readonly [count]? = "x";
    static [N.k]() { return 1; }
    e = 1;
}
export const g = { ["a" + "b"]: 1 };
