// Writes through a cast: the place is read, and takes what the cast says.
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(o[k] as unknown) = 1;
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(o.a as unknown) = "x";
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(n as unknown) = "x";
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(o.a as number | string) = "x";
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(n as number) += 1;
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(o.a as 1) = 2;
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(o.a!) = "x";
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(<unknown>o.a) = "x";
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(o.a satisfies number) = "x";
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎((n as unknown) as string) = "s";
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(n as unknown) += 1;
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(n as number | undefined) ??= 1;
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(n as number) = "x";
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(n as number) -= "x";
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(n as 1) += 1;
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(o.r as number) = 1;
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(cc as number) = 1;
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(un as number) = 1; print(un);
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(r.q?.a as number) = 1;
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(n as string) = "x";
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(o.u as number) = 1; o.u.size();
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎({ x: n } as { x: number }) = { x: 1 };
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎((o as { a: 1 | 2 }).a as 1) = 1;
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎let f: (x: number) => void = () => {}; (f as (x: string) => void) = x => { x.size(); }; // wording: the lines that say why
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(n as number)++;
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(o[k] as string) = "x";
// ---
declare const o: { a: number; b: string; readonly r: number; u: number | string }; declare const k: "a" | "b"; declare let r: { q?: { a: number } }; let n = 1; const cc = 1; let un: number;⏎(o[k] as unknown as number) += 1;
// ---
const cc = 1; (cc as number) = 2;
// ---
const cc = 1; (cc!) = 2;
// ---
const cc = 1; for ((cc as number) of [1]) {}
// ---
const [d] = [1]; [(d as number)] = [2];
// ---
function g() {} (g as unknown) = 1;
// ---
type O = Enum.UserInputType; type A<X> = X extends O ? X["Name"] : 1; const a: A<Enum.UserInputType.Keyboard> = 1;
// ---
type A<X, T extends Enum.InputActionType> = X extends Enum.KeyCode ? `${X["Name"]} on ${T["Name"]}` : 1; const a: A<Enum.KeyCode.A, Enum.InputActionType> = 1;
