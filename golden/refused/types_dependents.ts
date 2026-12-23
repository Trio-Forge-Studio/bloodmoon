declare function r(): LuaTuple<[true, number] | [false, string]>;
declare function t(): [true, number] | [false, string];
declare function k(): { kind: "a"; v: number } | { kind: "b"; v: string } | { kind: "c"; v?: undefined };
// ---
{ function f() { const [ok, v] = r(); if (ok) { const x: number = v; } else { const x: string = v; } const y: boolean = v; } } // differs: the message or its place
{ function g() { const [ok, v] = r(); if (!ok) return v; const x: number = v; return x; } }
{ function h() { const { kind, v } = k(); if (kind === "a") { const x: number = v; } else if (kind === "b") { const x: string = v; } else { const x: undefined = v; } } }
{ function i() { const { kind, v } = k(); switch (kind) { case "a": { const x: number = v; break; } case "b": { const x: string = v; break; } default: { const x: undefined = v; } } } }
{ function j() { let [ok, v] = r(); if (ok) { const x: number = v; } } } // differs: the message or its place
{ function l() { const [ok, v = 1] = r(); if (ok) { const x: number = v; } } } // differs: the message or its place
{ function m() { const [ok, v] = t(); if (ok) { const x: number = v; } if (typeIs(v, "number")) { const x: true = ok; } } } // differs: the message or its place
{ function n([ok, v]: [true, number] | [false, string]) { if (ok) { const x: number = v; } } }
{ function o() { const [ok, v] = r(); const q = () => { if (ok) { const x: number = v; } }; if (ok) { const w = () => { const x: number = v; }; } } }
{ function p() { const [ok, v] = r(); while (!ok) { const x: string = v; break; } const z = ok ? v + 1 : v; const zz: boolean = ok && v; } } // differs: the message or its place
{ function q2() { const [ok, [v]] = undefined as never as [true, [number]] | [false, [string]]; if (ok) { const x: number = v; } } } // differs: the message or its place
{ function r2() { const { kind: kk, v: vv } = k(); if (kk === "a") { const x: number = vv; } } }
{ function s2() { const [ok, v] = pcall(() => 1); if (ok) { const x: number = v; } if (!ok) { const x: number = v; } } } // differs: the message or its place
{ function t2() { const [ok, v] = r(); if (ok && v > 1) print(1); if (ok === true) { const x: number = v; } if (ok !== false) { const x: number = v; } if (v) { const x: number = v; } } } // differs: the message or its place
{ function u2({ kind, v }: { kind: "a"; v: number } | { kind: "b"; v: string }) { if (kind === "a") { const x: number = v; } else { const x: number = v; } } } // differs: the message or its place
{ function v2({ kind, v }: { kind: "a"; v: number } | { kind: "b"; v: string }) { if (kind === "a") { const x: number = v; } kind = "a"; } } // differs: the message or its place
