import { bySym, Cs, key } from "./shapes";
export const e1 = bySym;
export const e2 = { ...bySym };
export const e3 = { ...new Cs() };
export const e4 = { [key]: 2 };
export const e5 = [bySym, { [key]: 2 }];
