// A name's place is where it is first declared, functions before the rest.
export type T = number;
const a = 1;
let changes = 2;
declare const ambient: string;
export declare const hidden: string;
interface Shape { x: number }
const Shape = 5;
export { a, a as again, ambient, Shape };
export function late(): number { return a; }
export const last = 3, { x: inner } = { x: 1 };
export { type T as U };
