import { First, FirstWritten } from "./a";

export enum Second { One = First.One, Two = First.Three, Text = `${FirstWritten.Three}rd` }
