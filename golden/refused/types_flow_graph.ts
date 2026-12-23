// What control flow finds wrong. The cases share one file, so none may end what comes after it.
type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number };
interface Box { value?: string; inner?: { n: number } }
declare const shape: Shape;
declare const box: Box;
declare const flag: boolean;
declare const text: string | undefined;
declare const anything: unknown;
declare function fail(why: string): never;
declare function use(value: unknown): void;
declare function takes(value: number): void;
declare function isText(value: unknown): value is string;
declare function check(value: unknown): asserts value;

// ---
{ let x: number; use(x); }
{ let x: number; if (flag) x = 1; use(x); }
{ let x: number; if (flag) x = 1; else fail("no"); use(x); }
{ let x: number; while (flag) { x = 1; } use(x); }
{ let x: number; do { x = 1; } while (flag); use(x); }
{ let x: number; for (const v of [1]) x = v; use(x); }
{ let x: number | undefined; use(x); }
{ let x: number; const f = () => x; x = 1; use(f); }
{ let x!: number; use(x); }
{ let x: number; use(x!); }
{ let x: number; x += 1; }
{ let x: number; x++; }
{ let x: number; switch (shape.kind) { case "circle": x = 1; break; case "square": x = 2; break; } use(x); }
{ let x: number; switch (shape.kind) { case "circle": x = 1; break; } use(x); }
{ let x: number; try { x = 1; } catch (e) { x = 2; } use(x); }
{ let x: number; try { x = 1; } catch (e) { use(e); } use(x); }
{ use(late); const late = 1; }
{ const f = () => late; const late = 1; use(f); }
{ const late = late + 1; }
{ for (const v of v) use(v); }
{ let x; use(x); x = 1; const f = () => x; use(f); }
{ let x; x = 1; takes(x); x = "a"; takes(x); }
{ const xs = []; use(xs); }
{ const xs = []; xs.push(1); xs.push("a"); const n: number = xs[0]; use(n); }
{ const xs = []; const f = () => xs; xs.push(1); use(f); }
{ if (shape.kind === "circle") use(shape.side); } // differs: the message or its place
{ if (shape.kind !== "circle") use(shape.r); } // differs: the message or its place
{ if (shape.kind === "circle") { if (shape.kind === "square") use(1); } }
{ switch (shape.kind) { case "circle": use(shape.r); break; case "square": use(shape.r); } } // differs: the message or its place
{ switch (shape.kind) { case "line": break; } }
{ switch (true) { case shape.kind === "circle": use(shape.r); break; default: use(shape.r); } } // differs: the message or its place
{ const { kind } = shape; if (kind === "circle") use(shape.side); } // differs: the message or its place
{ const isCircle = shape.kind === "circle"; if (isCircle) use(shape.side); } // differs: the message or its place
{ text.size(); } // differs: the message or its place
{ if (text) text.size(); text.size(); } // differs: the message or its place
{ if (text !== undefined || flag) text.size(); } // differs: the message or its place
{ const n: number = text ?? "a"; use(n); }
{ box.value.size(); } // differs: the message or its place
{ if (box.value) box.value.size(); box.value.size(); } // differs: the message or its place
{ if (box.inner?.n === 1) use(box.inner.n); use(box.inner.n); }
{ if (box.inner?.n !== undefined) use(box.inner.n); else use(box.inner.n); }
{ let x: string | undefined = "a"; x.size(); x = undefined; x.size(); }
{ let x: string | number = 1; while (flag) { takes(x); x = "a"; } }
{ let x: string | number = 1; const f = () => takes(x); x = "a"; f(); }
{ let x: string | number = 1; const f = () => takes(x); f(); }
{ anything.a; }
{ if (isText(anything)) anything.size(); else anything.size(); }
{ const f = () => { check(shape.kind === "circle"); use(shape.side); }; use(f); } // differs: the message or its place
{ const f = (v?: string) => { if (!v) return; v.size(); return v.b; }; use(f); } // differs: the message or its place
{ const isNumber = (v: string | number) => v === 1; const v = [1, "a"].filter(isNumber); use(v); }
{ const strs = [1, "a"].filter(v => isText(v)); const n: number[] = strs; use(n); }
{ const f = (): number => { if (flag) return 1; }; use(f); }
{ const f = (): number => { use(1); }; use(f); }
{ const f = (): number => { fail("no"); }; use(f); }
{ const f = (): number => { while (true) {} }; use(f); }
{ const f = (): number => { switch (shape.kind) { case "circle": return 1; case "square": return 2; } }; use(f); }
{ const f = (): number => { switch (shape.kind) { case "circle": return 1; } }; use(f); }
{ const f = (): never => { use(1); }; use(f); }
{ const f = (): number | undefined => { if (flag) return 1; }; use(f); }
{ const f = (): void => { if (flag) return; }; use(f); }
{ break; }
{ continue; }
{ while (flag) { const f = () => { break; }; use(f); } }
{ switch (1 as number) { case 1: continue; } }
{ let x; while (flag) { const y = x; x = y + 1; } }
{ let x: string | number = "a"; for (;;) { if (flag) { x = 1; } else { takes(x); } } }
{ const f = () => { fail("no"); use(shape.nope); }; use(f); } // differs: the message or its place
{ const f = () => { fail("no"); let x: number; use(x); }; use(f); }
{ const f = () => { check(false); let x: number; use(x); }; use(f); }
{ const f = () => { check(isText(text) && flag); return text.size(); }; use(f); }
{ const f = (x: string | undefined = undefined) => x.size(); use(f); } // differs: the message or its place
{ const f = (x: string | undefined = "a") => x.size(); use(f); }
{ const f = <T extends string | undefined>(x: T) => { if (x !== undefined) return x.size(); return x.size(); }; use(f); }
{ delete box.value.a; } // differs: the message or its place
{ const n: number = flag && "a"; use(n); }
{ const x = text! + text; use(x); }
{ return; }
