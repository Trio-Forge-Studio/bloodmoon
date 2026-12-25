// The names of properties in types nobody wrote.
declare const word: "x" | "y";
const some = "a" as string;
const count = 1 as number;
export const o1 = { [some]: 1 };
export const o2 = { [count]: 1, b: "" };
export const o3 = { [word]: 1 };
export const o4 = { ["a" + "b"]: 1 };
export const o5 = { [`t`]: 1, [`t-t`]: 1, [1 + 1]: 2, [-1]: 3, [4]: 4, ["5"]: 5, ["f"]: 6, ["g-g"]: 7, 'h-h': 8, "i-i": 9 };
enum En { A, B = "b", C = "c-c", D = -4 }
export const o6 = { [En.A]: 1, [En.B]: 2, [En.C]: 3, [En.D]: 4 };
export interface I { [En.A]: 1; ["lit"]: 2 }
export const o7 = { "😀": 1, "é": 2, "a·b": 3, "ａ": 4, "é-": 5, "1": 6, '2': 7 };
export const o8 = { 'it\'s': 1, 'q"q': 2, 'a\\b': 3, 'n\nn': 4, "d'd": 5, "e\"e": 6, 'b\\"b': 7 };
export const o9 = { new() { return 1; } };
export const o10 = { "new": 1, delete() { return 1; }, 'default': 1 };
export function f() { return { [some]: 1, z: true }; }
export function g() {}
g['x\'y'] = 1;
g["ok"] = 1;
