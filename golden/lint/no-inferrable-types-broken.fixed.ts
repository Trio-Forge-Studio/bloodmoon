// rules: @typescript-eslint/no-inferrable-types
// fixes differ: Roblox has no such names, so they are the program's own and may give another type
declare function String(value: unknown): "a" | "b";
declare function Number(value: unknown): any;
declare function Boolean(value: unknown): never;
declare const NaN: 1, Infinity: any;

export let a = String(1), b = Number(1), c = Boolean(1), d = NaN, e = -Infinity, f = -Number(1);
export let g = String?.(1), h = (Number)(1), i = 1;
