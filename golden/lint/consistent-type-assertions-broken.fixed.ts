// rules: @typescript-eslint/consistent-type-assertions
// fixes differ: the rule writes `a as T | b`, `{} as T;`, `a as T ? -b : c`, `returna as T`, and drops comments
declare const a: unknown;
declare const n: number;
declare const flag: boolean;
const or = a as number | n;
const and = a as number & n;
const right = n | a as number;
const far = n === a as number & 1;
const minus = a as boolean ? -n : n;
const digit = a as boolean ? -1 : n;
const not = a as boolean ? !flag : flag;
const group = a as boolean ? (n) : n;
const inner = a as boolean ? (-n) : n;
{ x: 1 } as unknown;
{ x: 1 } as unknown && flag;
function () {} as unknown || flag;
const arrow = () => {} as boolean && flag;
function spaced(): unknown { returna as string; }
const first = a as string;
const second = a as string;
const third = a as string;
export default class {} as unknown || flag;
