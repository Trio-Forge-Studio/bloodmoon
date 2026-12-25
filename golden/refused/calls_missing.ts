// A call of what may be missing says so twice where something takes its type from the call.
interface O { a: number } interface A { m?<T>(): T; } interface B { m?: () => O; } interface C { m?(): O }
declare const v: A & B, vc: C, va: A, vn: { m: (() => O) | null, u: (() => O) | null | undefined }, f: undefined | (() => () => O), ff: () => undefined | (() => O), p: { m?(): Promise<O> };
// ---
const w = v.m(); print(w);
v.m();
print(v.m());
let w = v.m(); print(w);
const w = v.m() as unknown; print(w);
const w: unknown = v.m(); print(w);
const w = vc.m(); print(w.a);
const w = va.m<string>(); print(w);
const w = vn.m(), u = vn.u(); print(w, u);
const w = ff()(); print(w);
const w = f(); print(w);
const w = f()(); print(w);
const w = (vc.m()); print(w);
const w = (vc.m)(); print(w);
const w = vc["m"](); print(w);
const w = { a: vc.m() }; print(w);
const { a } = vc.m(); print(a);
const { a = vc.m() } = {} as { a?: O }; print(a);
const [a = vc.m()] = [] as O[]; print(a);
function g(a = vc.m()) { print(a); }
function g(a: O = vc.m()) { print(a); }
class K { a = vc.m(); b: O = vc.m(); static c = vc.m(); }
for (let i = vc.m(); ;) { print(i); }
async function g() { const w = await p.m(); print(w); }
async function g() { const w = await (vc.m()); print(w); }
const w = vc.m() ?? 1; print(w);
const w = vc.m().a; print(w);
const w = vc.m()!; print(w);
const w = vc.m?.(); print(w);
declare const z: C | undefined; const w = z.m(); print(w);
declare const z: C | undefined; const w = z?.m(); print(w);
let w; w = vc.m(); print(w); // differs: TypeScript reads the call once more where it looks for the type of `w`
const w = () => vc.m(); print(w);
export default vc.m();
