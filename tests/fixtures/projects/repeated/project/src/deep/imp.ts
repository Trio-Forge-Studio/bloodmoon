export const i1 = {} as { a: import("../lib").Other; b: typeof import("../lib"); c: typeof import("../lib").s1; d: import("../lib").Al<'x'>; e: (import("../lib").Other)[]; f: import("../lib").Other["o"]; g: import("../barrel").Renamed; h: import("../barrel").N.T; i: typeof import("../barrel"); j: import("../lib").Al<import("../lib").E extends 1 ? 'x' : "y"> };
export const i2 = (a: import("../lib").Other): import("../lib").Other => a;
export const i3 = { ...i1 };
export interface Own { a: 1 }
export const i4 = {} as { a: import("./imp").Own; b: typeof import("./imp") };
