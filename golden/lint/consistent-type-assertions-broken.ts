// rules: @typescript-eslint/consistent-type-assertions
// fixes differ: the rule writes `a as T | b`, `{} as T;`, `a as T ? -b : c`, `returna as T`, and drops comments
declare const a: unknown;
declare const n: number;
declare const flag: boolean;
const or = <number>a | n;
const and = <number>a & n;
const right = n | <number>a;
const far = n === <number>a & 1;
const minus = <boolean>a ? -n : n;
const digit = <boolean>a ? -1 : n;
const not = <boolean>a ? !flag : flag;
const group = <boolean>a ? (n) : n;
const inner = <boolean>a ? (-n) : n;
<unknown>{ x: 1 };
<unknown>{ x: 1 } && flag;
<unknown>function () {} || flag;
const arrow = () => <boolean>{} && flag;
function spaced(): unknown { return<string>a; }
const first = </* why */ string>a;
const second = <string>/* why */ a;
const third = <string>(a /* why */);
export default <unknown>class {} || flag;
