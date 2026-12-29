import { isText, make } from "./guards";

export const asked = (value: string | number) => (isText(value) ? value : undefined);
export const made = (value: string | number) => (make(isText)(value) ? value : undefined);
