// Properties whose names begin with `@@`, as some libraries have them. They are names like all others.
export {};
// ---
class A { "@@a" = 1; "@@b"() { return 1; } static "@@c" = 2; } const n: number = new A()["@@a"]; print(n, new A()["@@b"](), A["@@c"]); const k: never = null! as keyof A;
class A { "@@a" }
class A { "@@a"; m() {} "@@1" = 2 } new A()["@@2"];
class {⏎	"@@a/b"
const a = { "@@a": 1, b: 2 }; const n: never = a; const { "@@a": c, ...rest } = a; const m: never = rest; c;
interface T { "@@x/y": 1; z: 2 } type K = keyof T; const k: K = "@@x/y"; const n: never = k; declare const t: T; const m: never = t["@@x/y"];
const o = { ["@@a"]: 1, ["b"]: 2 }; const n: never = o; class C { ["@@q"] = 1 } const c: { "@@q": string } = new C();
type M = { [P in "@@a" | "b"]: P }; const m: M = { "@@a": "@@a", b: "b" }; const q: { "@@a": 1 } = m;
const x: { [k: string]: number } = { "@@a": "b" }; const y: { a: 1 } = { a: 1, "@@z": 2 };
const x: { [k: symbol]: number } = { "@@a": 1 }; const y: { "@@12": number } = {};
declare const s: unique symbol; const a = { [s]: 1, "@@1": 2 }; const n: never = a; a["@@5"]; const { [s]: q, ...r } = a; const m: never = r; q;
function f({ "@@a": a }: { "@@a": number }) { return a; } f({ "@@a": "b" }); f({}); // differs: as TypeScript 7.1 judges it
