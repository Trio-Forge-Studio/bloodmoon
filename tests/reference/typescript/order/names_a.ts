export type Same = { z: 1 } | "q";
export type Text = `b${string}`;
export interface Box { inA: 1 }
export type Pair<T> = T extends string ? [T] : never;
