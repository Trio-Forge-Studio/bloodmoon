// rules: @typescript-eslint/no-inferrable-types
// fixes differ: Roblox has no such names, so they are the program's own and may give another type
declare function String(value: unknown): "a" | "b";
declare function Number(value: unknown): any;
declare function Boolean(value: unknown): never;
declare const NaN: 1, Infinity: any;

export let a: string = String(1), b: number = Number(1), c: boolean = Boolean(1), d: number = NaN, e: number = -Infinity, f: number = -Number(1);
export let g: string = String?.(1), h: number = (Number)(1), i: number = 1;
