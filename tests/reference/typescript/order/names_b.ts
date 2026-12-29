export type Same = { y: 1 } | "p";
export type Text = `a${string}`;
export interface Box { inB: 1 }
export type Pair<T> = T extends string ? { t: T } : never;
