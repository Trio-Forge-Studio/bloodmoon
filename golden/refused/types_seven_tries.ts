declare function num(): number;
declare function stop(): never;
declare const b: boolean;
declare const k: "a" | "b";
declare let v: string | number;
// ---
function f(): number { try { try { return 1; } finally { if (b) num(); } } finally { if (b) num(); } }
// ---
function f(): number { try { return 1; } finally { try { num(); } finally { if (b) num(); } } }
// ---
function f(): number { try { stop(); } finally { while (b) num(); } }
// ---
function f(): number { try { stop(); } catch { return 2; } finally { do num(); while (b); } }
// ---
function f(): number { try { while (true) { num(); } } finally { if (b) num(); } }
// ---
function f(): number { try { throw "a"; } finally { switch (k) { case "a": num(); break; case "b": num(); } } }
// ---
function f(): number { try { if (b) return 1; else return 2; } finally { if (b && k === "a") num(); else num(); } }
// ---
function f(): number { try { return 1; } finally { if (b) num(); } num(); }
// ---
function f(): number { try { if (b) return 1; } finally { if (b) num(); } }
// ---
function f(): number { try { return 1; } catch { num(); } finally { if (b) num(); } }
// ---
function f(): number { for (;;) { try { if (b) break; return 1; } finally { if (b) num(); } } }
// ---
function f(): number { out: { try { break out; } finally { if (b) num(); } } }
// ---
function f(): number { for (const i of [1]) { try { continue; } finally { if (b) num(); } } }
// ---
function f(): number { try { return 1; } finally { if (b) stop(); } }
// ---
function f(): number { try { num(); } finally { if (b) stop(); else stop(); } }
// ---
const f = (): number => { try { return 1; } finally { if (b) num(); } };
// ---
const f = () => { try { stop(); } finally { if (b) num(); } }; const n: 9 = f;
// ---
const f = () => { try { return 1; } finally { if (b) num(); } }; const n: 9 = f;
// ---
class A { m(): number { try { stop(); } finally { if (b) num(); } } }
// ---
function f() { v = 1; try { v = ""; return; } finally { if (b) num(); const n: 9 = v; } }
// ---
function f() { v = 1; try { if (b) { v = ""; return; } } finally { if (b) num(); } const n: 9 = v; }
// ---
function f() { let x: number; try { x = 1; return; } finally { if (b) num(); } print(x); }
// ---
function f() { let x: number; try { if (b) return; x = 1; } finally { if (b) num(); } print(x); }
// ---
function f() { const g = (): number => { try { return 1; } finally { if (b) num(); } }; try { return g(); } finally { if (b) g(); } }
// ---
function f(): number { try { try { return 1; } catch { stop(); } finally { if (b) num(); } } finally { if (b) num(); } }
// ---
function f(): number { try { return 1; } catch { try { stop(); } finally { if (b) num(); } } }
// ---
function f(): number { try { stop(); } finally { try { if (b) num(); } finally { if (b) num(); } } }
// ---
function f(): number { try { stop(); } finally { if (b) return 1; } }
// ---
function f(): number { try { if (b) num(); else stop(); } finally { if (b) num(); } }
// ---
function f(): number { try { stop(); } catch { num(); } finally { if (b) num(); } }
// ---
const f = (): number => { try { return 1; } catch { stop(); } finally { if (b) num(); } };
// ---
const f = () => { try { return 1; } catch { stop(); } finally { if (b) num(); } }; const n: 9 = f;
// ---
const f = () => { try { stop(); } catch { stop(); } finally { if (b) num(); } }; const n: 9 = f;
// ---
function f() { let x: number; try { x = 1; } catch { stop(); } finally { if (b) num(); } print(x); }
// ---
function f() { v = 1; try { v = ""; } catch { stop(); } finally { if (b) num(); } const n: 9 = v; }
// ---
function f(): number { for (const i of [1]) { try { stop(); } finally { if (b) num(); } } }
// ---
async function f(): Promise<number> { try { return await Promise.resolve(1); } catch { stop(); } finally { if (b) num(); } }
