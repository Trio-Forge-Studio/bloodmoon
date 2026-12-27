// `globalThis["x"]` read, written and called, and the members of a namespace or an enum by their key.
export {};
declare global { var held: number; let later: number; const fixed: number; class Kept { a: number; } enum Kind { A } function made(): number; namespace Space { const x: number; } interface OnlyType { a: 1 } type Alias = 1; var maybe: string | undefined; }
// ---
globalThis["held"] = 2; const s: string = globalThis["held"]; globalThis["held"]++; globalThis["held"] += 1; delete globalThis["held"];
globalThis["later"]; globalThis["fixed"]; globalThis["Kept"]; new globalThis["Kept"](); globalThis["later"] = 1;
globalThis["Kind"].A; globalThis["made"](); globalThis["made"] = () => 1; globalThis["Space"].x; globalThis["OnlyType"]; globalThis["Alias"]; globalThis["Kind"] = 1; globalThis["Space"] = 1;
globalThis.later; globalThis.fixed; globalThis.Kept; new globalThis.Kept(); globalThis.later = 1; globalThis.OnlyType; globalThis.Kind = 1; globalThis.Space = 1; globalThis.made = 1; delete globalThis.held;
print(globalThis["print"]);
globalThis["print"]("a");
globalThis.print("a");
globalThis["print"] = 1;
globalThis.print = 1;
globalThis["game"];
globalThis["workspace"].Name;
globalThis["game"].GetService("Players");
globalThis["nothing"];
globalThis["nothing"] = 1;
globalThis["nothing"]();
globalThis["nothing"].foo;
globalThis.nothing;
globalThis.nothing = 1;
globalThis.nothing();
globalThis.nothing.foo;
globalThis["prnt"];
globalThis["prnt"]("a");
globalThis.prnt;
globalThis["globalThis"];
globalThis["globalThis"]["print"]("a");
globalThis["globalThis"] = 1 as never;
globalThis.globalThis = 1 as never;
globalThis["undefined"];
globalThis["undefined"] = undefined;
globalThis.undefined = undefined;
globalThis.undefined;
globalThis["Part"];
globalThis["math"]["floor"](1.5);
const n: number = globalThis["math"].floor(1.5);
const n: string = globalThis["math"].floor(1.5);
declare const key: "print" | "error"; globalThis[key]; declare const any: string; globalThis[any]; declare const num: number; globalThis[num]; globalThis[1]; globalThis[any] = 1; globalThis[any]();
const key = "print"; globalThis[key]("a"); const other = "nothing"; globalThis[other];
globalThis[`print`]("a"); globalThis[`nothing`];
globalThis?.["print"]("a"); globalThis?.["nothing"]; globalThis["print"]?.("a"); (globalThis)["print"]("a"); globalThis!["print"]("a");
(globalThis as { a?: number })["a"]; (globalThis as any)["x"]; const g = globalThis; g["print"]("a"); g["nothing"];
const { print: p } = globalThis; const { nothing } = globalThis; const { ["print"]: q } = globalThis; const { ["nothing"]: r } = globalThis;
if ("print" in globalThis) { globalThis["print"]("a"); } if ("nothing" in globalThis) { globalThis["nothing"]; }
this["print"]; this.print; this["nothing"]; const f = () => this["nothing"];
globalThis["globalThis"].globalThis["globalThis"].nothing;
globalThis.globalThis.print("a"); globalThis.globalThis.nothing; globalThis.globalThis["nothing"];
globalThis["globalThis"]++; delete globalThis["globalThis"]; delete globalThis.globalThis; delete globalThis["nothing"]; delete globalThis["print"];
[globalThis["held"]] = [1]; ({ a: globalThis["nothing"] } = { a: 1 }); for (globalThis["nothing"] of [1]) {}
globalThis[""]; globalThis["toString"]; globalThis["constructor"]; globalThis["__proto__"]; globalThis["hasOwnProperty"];
const s = globalThis["nothing"]; const n: number = s; const t = globalThis["nothing"] as string;
declare const T: typeof globalThis; T["print"]("a"); T["nothing"]; T["globalThis"] = T;
if (globalThis["held"] === 1) { const o: 2 = globalThis["held"]; } if (globalThis["maybe"] !== undefined) { globalThis["maybe"].size(); } globalThis["maybe"].size(); globalThis.maybe.size();
type T = (typeof globalThis)["held"]; const t: T = "a"; type M = (typeof globalThis)["nothing"]; type L = (typeof globalThis)["later"];
type A = typeof globalThis.Kept; type B = typeof globalThis.Kind; type C = globalThis.Kept; const c: C = { a: 1 }; type E = (typeof globalThis)["Kind"];
