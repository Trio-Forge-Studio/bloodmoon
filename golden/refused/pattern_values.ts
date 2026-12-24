export {}; let a: number, b: number;
// ---
const { p } = { p: 1, q: 2 };
const { p: { x } } = { p: { x: 1, y: 2 } };
const { p } = { p: 1, q() {} };
const { p } = {};
const { p = 1 } = { q: 1 }; // wording: how a type is shown
({ a } = { a: 1, b: 2 });
({ a } = { a: 1, b });
({ a, ...{} } = { a: 1, b: 2 });
({} = { a: 1 });
({ a: [a] } = { a: [1], b: 2 });
[{ a }] = [{ a: 1, b: 2 }];
const [{ p }] = [{ p: 1, q: 2 }];
const { ["p"]: x } = { p: 1, q: 2 };
function f({ p } = { p: 1, q: 2 }) {}
function f({ p }: { p: number } = { p: 1, q: 2 }) {}
const { p } = b ? { p: 1, q: 2 } : { p: 2 };
const { p } = { p: 1, ["q"]: 2 };
const { p } = { p: 1, ...{ q: 2 } };
const { p } = { "p": 1, "q": 2 };
const { p } = { p: 1, 3: 2 };
const { p } = ({ p: 1, q: 2 });
const { p } = { p: 1, q: 2 } as const;
const { p: { x } = { x: 1, y: 2 } } = { p: { x: 1 } };
const { p } = (() => ({ p: 1, q: 2 }))();
const { p: [{ x }] } = { p: [{ x: 1, y: 2 }] };
const { p: {} } = { p: { x: 1 } };
const f = ({ p } = { p: 1, q: 2 }) => p;
const f = ({ p, q } = { p: 1 }) => p;
const { p } = b ?? { p: 1, q: 2 }; // wording: how a type is shown
const { p } = (0 as number, { p: 1, q: 2 });
let x: { p: number }; x = { p: 1, "q": 2 };
class C { m({ p } = { p: 1, q: 2 }) {} }
const f = ({ p: { x = 1 } } = { p: {} }) => x; f({ p: { x: 2 } }); f({ p: {} }); // differs: a second problem here
const f = ({ p, q = 1 } = { p: 1 }) => p + q; f({ p: 1, q: "a" });
const f = ({ q = 1 } = {}) => q; const n: string = f();
