// Patterns that take a property whose name is only known at run time.
declare const str: string;
declare const num: number;
declare const hidden: string;
declare const o: { s: string };
const fixed = "q";
enum E { A = "a" }
type Any = { [k: string]: number };
export function f({ [str]: a = 1, b }: Any) { return a; }
export function g([{ [num]: a }]: Any[], { [o.s]: b, [fixed]: c, [E.A]: d }: Any) { return a; }
export const h = ({ [hidden]: a }: Any) => a;
export const i = { m({ [hidden]: a }: Any) { return a; }, n: function ({ [hidden]: a }: Any) { return a; } };
export class K { constructor({ [str]: a }: Any) {} m({ [str]: a } = {} as Any) { return a; } f = ({ [hidden]: a }: Any) => a; }
export default ({ [hidden]: a }: Any) => a;
