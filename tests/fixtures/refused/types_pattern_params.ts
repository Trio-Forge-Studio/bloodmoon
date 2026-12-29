declare const xs: number[];
// ---
{ const h = ({ a = 1, b = a }: { a?: number; b?: number }) => b; }
{ const h: (v: { a?: number; b?: number }) => void = ({ a = 1, b = a }) => {}; }
{ const h = ({ a = 1, b = () => a }) => b; }
{ function h(a = () => b, b = 1) {} }
{ function h(a = 1, [b] = [a]) { return b; } }
{ const h = ([a, b] = [1]) => a; }
{ const h = ([a, b = 2] = [1]) => a; h([1, "x"]); }
{ const h = ({ a: { b = 1 } }) => b; h({ a: { b: "x" } }); h({}); } // differs: as TypeScript 7.1 judges it
{ const h = ({ a: { b = 1 } = {} }) => b; h({ a: {} }); h({}); h({ a: { b: "" } }); }
{ const h = ({ a = 1, ...r }) => r; }
{ const h = ([a = 1, ...r]) => r; const z: number[] = h([1, "x"]); }
{ const h = ([]) => 1; h([1, 2]); h("ab"); h(1); }
{ const h = ({}) => 1; h({}); h(1); h({ a: 1 }); h(undefined); }
{ const h = ([, a = 1]) => a; h([]); h(["x"]); h([1, "x"]); }
{ class K { m({ a = 1 } = {}) { return a; } } new K().m({ a: "x" }); }
{ const h = ({ a = undefined }) => a; }
{ const h = ({ a = [] }) => a; h({ a: [1] }); }
{ const h = ({ a = 1 as number | string }) => a; h({ a: "x" }); }
{ xs.map(([a = 1]) => a); }
{ const h = ({ "a-b": a = 1, 3: d = "x" }) => a; h({ "a-b": 2, 3: "" }); h({ 3: 1 }); }
{ const k = "z"; const h = ({ [k]: a = 1 }) => a; h({ z: 2 }); }
{ const [,] = 5; }
{ const {} = 5; }
{ for (const [] of [1]) {} }
{ const h = ({ a }) => a; }
{ const h = ([a, { b }]) => a; }
{ (({ a = 1 }) => a)({ a: "x" }); }
{ (({ a = 1 }) => a)(); }
{ const h = ([...r]) => r; }
{ const h = ([a = 1, ...r]) => r; }
{ const h = ([...[a]]) => a; }
{ const h = ({ a = 1, b = a }) => b; }
{ const h = ({ a = 1, b = a } = {}) => b; }
{ const h = ([a = 1, b = a]) => b; }
{ const h = ([a = 1, b = a] = [1]) => b; }
{ const h = ({ a = 1, b = a + 1 }) => b; }
{ const h = ({ a = 1, b: [d = a] = [] }) => d; }
{ function h({ a = a }) {} }
{ function h({ a = a }: { a?: number }) {} }
{ function h(a = b, b = 1) {} }
{ function h({ a = b }: { a?: number }, b = 1) {} }
{ function h([a] = [b], b = 1) {} }
