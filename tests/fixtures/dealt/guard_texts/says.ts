import { isText, make } from "./guards";

export const one: 0 = isText;
export const two: { is: 1 } = { is: isText };
export const three: 0 = make(isText);
export let four: (typeof isText)?;
export const five: 0 = [isText, make];
