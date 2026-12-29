// Checked without `held.ts`, this has to read the bases itself.
import { built } from "./held";

export const first = built()[0];
export const { 0: taken, ...rest } = built();
export const copied = { ...built() };
