import { Second } from "./b";

// Which of the two enums is asked for first hangs on the order of the files. `c.ts` and `d.ts` have it the other way.
export enum First { One = 1, Two = Second.One, Three }
export const enum FirstWritten { One = 1, Two = Second.One, Three }
