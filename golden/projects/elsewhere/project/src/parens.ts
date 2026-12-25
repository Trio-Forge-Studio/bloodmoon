export const pub = { p: { q: 1 } };
export type Al = { p: { q: number } };
export interface If { a: number }
type Hid = { p: 1 };
export const q = {} as { e: (typeof pub)["p"]; f: (Al)["p"]; g: keyof (Al); h: keyof (typeof pub); i: ((Al)["p"])["q"]; j: (keyof Al)[]; k: ({ a: 1 })["a"]; l: keyof ({ a: 1 }); n: (Hid)["p"]; o: (Al); r: readonly (Al)[]; s: (Al)[] };
export const q2 = { ...q };
export type G<T> = { a: (T)["length" & keyof T]; b: keyof (T) };
export const q3 = {} as { x: typeof q };
export function f() { return q; }
export const q4 = { ...({} as G<string>) };
export const q5 = (x: (Al)["p"], y: keyof (Al)) => ({} as (Hid)["p"]);
