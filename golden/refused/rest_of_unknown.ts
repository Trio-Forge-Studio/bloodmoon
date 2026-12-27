declare const u: unknown;
declare const v: void;
let any: any;
let empty: {};
let needs: { a: number };
let may: { a?: number };
let b: unknown;
// ---
({ ...empty } = u);
({ ...may } = u);
({ ...needs } = u);
({ ...any } = u);
({ ...empty } = v);
({ b, ...empty } = u);
for ({ ...empty } of [u]) print(1);
for ({ ...needs } of [u]) print(1);
const { ...c } = u;
const { ...c } = v;
const [{ ...c }] = [u];
