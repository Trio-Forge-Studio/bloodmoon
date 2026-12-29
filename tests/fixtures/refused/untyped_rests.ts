// Parameters that are patterns with a rest, `this` without a type, and keys of type any.
export {};
declare const o: { constructor: Callback; other: (this: string, a: number) => void; plain: (a: number) => void };
interface Held { id: string }
interface State { readonly [id: string]: Held }
declare const state: State;
declare const id: any;
// ---
export function f({ ...rest }) { print(rest.a); return rest; }
export function f([...rest]) { print(rest); return rest; }
export function f({ x, ...rest }) { print(rest); return rest; }
export function f([x, ...rest]) { print(rest); return rest; }
export function f({ a: [...rest] }) { print(rest); return rest; }
o.constructor = function (this, ...args: unknown[]) { print(this, args); };
o.other = function (this, a) { print(this, a); };
o.plain = function (this, a) { print(this, a); };
const f = function (this, a: number) { print(this, a); }; print(f);
function g(this) { print(this); } print(g);
print({ a: 1, m(this, b: number) { print(this.a, b); }, n: function (this) { print(this.a); } });
const a: State = { ...state, [id]: undefined }; print(a);
const a: { [k: string]: undefined } = { [id]: undefined }; print(a);
