import { n1, n2, n3, N4, n5, N6, n7, n8, n10, n12 } from "./numbers";
export const m1 = n1;
export const m2 = { n2, n3 };
export const m4 = { ...({} as N4) };
export const m5 = [n5];
export const m6 = new N6().m();
export const m7 = n7;
export const m8 = { n8, n10, n12 } as const;
