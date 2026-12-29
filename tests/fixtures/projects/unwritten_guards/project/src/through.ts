import { isText, make } from "./tests";

export const isLong = (value: string | Array<number>) => isText(value);
export const made = make(isText);
