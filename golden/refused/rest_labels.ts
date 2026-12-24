// What a parameter is called that is an element of a tuple in a rest parameter.
type F<T extends unknown[]> = (self: 1, ...rest: T) => void;
declare const none: never;
// ---
const a: F<[string]> = none as F<[number]>;
const b: F<[p: string]> = none as F<[q: number]>;
const c: F<[p: string]> = none as F<[1, ...number[]]>;
const d: F<[p: 1, z: string]> = none as F<[q: 1, ...y: number[]]>;
const e: F<[p?: string]> = none as F<[{}, 2]>;
const f: (...x: [a: string, b: number]) => void = none as (...x: [c: string, d: string]) => void;
const g: (...x: [string, number]) => void = none as (...x: [string, string]) => void;
const h: (...x: unknown[]) => void = none as F<[q: 1]>;
const i: (z: 1, y: 2) => void = none as F<[2, 3]>;
const j: (...x: string[]) => void = none as (a: string, ...y: [b: string, ...c: number[]]) => void;
const k: (a: 1, b: 2, c: 3) => void = none as F<[2, ...number[], string]>;
const l: TypedPropertyDescriptor<(this: unknown, ...input: unknown[]) => Promise<unknown>> = none as TypedPropertyDescriptor<(p: Player) => Promise<number>>;
