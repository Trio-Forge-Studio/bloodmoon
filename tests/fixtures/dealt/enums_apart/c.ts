import { Third, ThirdWritten } from "./d";

export enum Fourth { One = Third.One, Two = Third.Three }
export const enum FourthWritten { One = ThirdWritten.One, Two = ThirdWritten.Three }
