import { Fourth, FourthWritten } from "./c";

export enum Third { One = 1, Two = Fourth.One, Three }
export const enum ThirdWritten { One = 1, Two = FourthWritten.One, Three }
