declare function num(): number;
declare function load(): string | undefined;
declare const b: boolean;
declare const o: { a(): void } | undefined;
// ---
{ try { print(1); } catch (e) { const s: string = e; } } // differs: the message or its place
{ try { print(1); } catch (e) { print(e.message); } }
{ try { print(1); } catch (e: string) { print(e); } }
{ try { print(1); } catch (e: unknown) { print(e); } }
{ try { print(1); } catch (e) { const e = 1; } }
{ try { print(1); } catch (e) { let e = 1; } }
{ try { print(1); } catch (e) { { let e = 1; } } }
{ try { print(1); } catch ({ message }) { print(message); } }
{ try { print(1); } catch { print(e); } }
{ try { print(1); } catch (e) {} print(e); }
{ try { const x = 1; } catch { print(x); } }
{ let x: number; try { x = num(); } catch {} print(x); }
{ let x: number; try { x = num(); } catch { x = 0; } print(x); }
{ let x: number; try { x = num(); } finally {} print(x); }
{ let x: number; try { num(); } finally { x = 1; } print(x); }
{ let x: number; try { x = num(); } finally { print(x); } }
{ let x: number; try { num(); } catch { print(x); } }
{ let x: number; try { x = num(); } catch { error("a"); } print(x); }
{ let x: number; for (;;) { try { x = num(); break; } catch {} } print(x); }
{ let x: number; for (;;) { try { x = num(); break; } catch { break; } } print(x); }
{ function f(): number { try { return 1; } catch {} } }
{ function f(): number { try { return 1; } catch { return 2; } } }
{ function f(): number { try { return 1; } finally {} } }
{ function f(): number { try { num(); } finally { return 1; } } }
{ function f(): number { try { num(); } catch { return 1; } } }
{ function f(): number { try { error("a"); } finally { num(); } } }
{ function f(): string { try { return 1; } catch { return "a"; } } } // differs: the message or its place
{ let s = load(); try { if (s === undefined) throw 1; } catch { s = ""; } print(s.size()); }
{ let s = load(); try { if (s === undefined) throw 1; } catch {} print(s.size()); } // differs: the message or its place
{ let s = load(); try { if (s === undefined) throw 1; } finally {} print(s.size()); }
{ let s = load(); try { if (s === undefined) throw 1; } finally { print(s.size()); } } // differs: the message or its place
{ let s: string | undefined = "a"; try { s = undefined; s = "b"; } catch { print(s.size()); } } // differs: the message or its place
{ let s: string | undefined = "a"; try { print(s); } catch { print(s.size()); } }
{ let s: string | undefined = "a"; try { s = load(); s = "b"; } finally { s = "c"; } print(s.size()); }
{ let s: string | undefined = "a"; try { print(1); } catch { s = undefined; } print(s.size()); } // differs: the message or its place
{ let s: string | undefined = "a"; try { print(1); } catch { s = undefined; return; } print(s.size()); }
{ function f() { let s: string | undefined = "a"; try { print(1); } catch { s = undefined; return; } print(s.size()); } }
{ function f() { let s: string | undefined = "a"; try { s = undefined; if (b) return; s = "b"; } finally { num(); } print(s.size()); } }
{ function f() { let s: string | undefined = "a"; try { try { s = undefined; if (b) return; s = "b"; } finally { num(); } } finally { print(s.size()); } } } // differs: the message or its place
{ function f() { let s: string | undefined = "a"; try { try { s = undefined; s = "b"; } finally { num(); } } catch { print(s.size()); } } } // differs: the message or its place
{ function f() { let s: string | undefined = "a"; try { try { s = undefined; s = "b"; } finally { s = "c"; } } catch { print(s.size()); } } }
{ function f() { let s: string | undefined = "a"; try { try { print(1); } catch { s = undefined; s = "b"; } } catch { print(s.size()); } } }
{ function f() { let s: string | undefined = "a"; try { const g = () => { s = undefined; }; } catch { print(s.size()); } } }
{ function f() { const s = load(); try { if (!s) return; } finally { num(); } print(s.size()); } }
{ function f() { const s = load(); try { if (!s) return; print(s.size()); } finally { print(s.size()); } } } // differs: the message or its place
{ function f(o: { a?: string }) { o.a = "x"; try { delete o.a; } catch { print(o.a.size()); } } } // differs: the message or its place
{ function f(o: { a?: string }) { o.a = "x"; try { num(); } catch { print(o.a.size()); } } }
{ function f(o: { a?: string }) { try { num(); } catch { return; } finally { o.a = "x"; } print(o.a.size()); } }
{ try { break; } catch {} }
{ try { continue; } catch {} }
{ while (b) { try { break; } catch { continue; } } }
{ const f = () => { try { return 1; } catch { return "a"; } }; const x: number = f(); } // differs: the message or its place
{ const f = () => { try { return 1; } catch { return "a"; } }; const x: number | string = f(); }
{ const f = () => { try { return 1; } catch {} }; const x: number = f(); } // differs: the message or its place
{ const f = () => { try { return 1; } finally { print(1); } }; const x: number = f(); }
{ const f = () => { try { return 1; } finally { return "a"; } }; const x: string = f(); } // differs: the message or its place
{ function f(o: { a?: string }) { o.a = "x"; delete o.a; } }
{ function f(o: { a: string | undefined }) { o.a = undefined; delete o.a; } }
{ function f(o: { a: string }) { o.a = "x"; delete o.a; } }
{ function f(): number { try { error("a"); } finally { num(); } } }
{ function f(): number { try { error("a"); } finally { if (b) num(); } } }
{ function f(): number { let x = 1; try { error("a"); } finally { x = 2; } } }
{ function f(): number { let x = 1; try { error("a"); } finally { x = 2; x = 3; } } }
{ function f(): number { let x = 1; try { x = 3; error("a"); } finally { x = 2; } } }
{ function f(): number { try { throw "a"; } finally { if (b) num(); } } }
{ function f(): number { try { if (b) return 1; error("a"); } finally { if (b) num(); } } }
{ function f(): number { try { if (b) return 1; error("a"); } finally { num(); } } }
{ function f(): number { try { if (b) return 1; error("a"); } catch (e) { throw e; } finally { if (b) num(); } } }
{ function f(): number { try { if (b) return 1; error("a"); } catch (e) { error("b"); } finally { b ? num() : num(); } } }
{ function f(): number { try { return 1; } catch (e) { error("b"); } finally { if (b) num(); } } }
{ function f(): number { try { return 1; } catch (e) { throw "b"; } finally { if (b) num(); } } }
{ function f(): number { try { return 1; } catch (e) { error("b"); } finally { for (const i of [1]) num(); } } }
{ function f(): number { try { return 1; } catch (e) { error("b"); } finally { num(); num(); print(b); } } }
{ function f(): number { try { return 1; } catch (e) { error("b"); } finally { const k = b && num(); } } }
{ function f(k: "a" | "b"): number { try { switch (k) { case "a": return 1; case "b": return 2; } } finally { if (b) num(); } } }
{ function f(k: "a" | "b"): number { try { switch (k) { case "a": return 1; case "b": return 2; } } finally { num(); } } }
{ function f(): number { try { return 1; } catch (e) { error("b"); } finally { o?.a(); } } }
{ function f(): number { try { return 1; } catch (e) { error("b"); } finally { num(); const g = () => b && num(); } } }
{ function f(): number { try { return 1; } catch (e) { error("b"); } finally { try { num(); } catch {} } } }
{ function f(): number { try { return 1; } catch (e) { error("b"); } finally { { if (b) return 1; } } } }
{ function f(): number { try { return 1; } catch (e) { error("b"); return 2; } finally { if (b) num(); } } }
{ function f(): number { while (true) { try { return 1; } catch (e) { error("b"); } finally { if (b) num(); } } } }
{ const f = (): number => { try { return 1; } catch (e) { error("b"); } finally { if (b) num(); } }; }
{ const f = () => { try { return 1; } catch (e) { error("b"); } finally { if (b) num(); } }; const x: number = f(); }
{ const f = { m(): number { try { return 1; } catch (e) { error("b"); } finally { if (b) num(); } } }; }
{ function f(s: string | undefined) { s = "a"; if (s === undefined) { s ??= "d"; } print(s.size()); } }
{ function f(s: string | undefined) { return 1; print(s.size()); } } // differs: the message or its place
{ function f(s: string | undefined) { if (!s) return; print(s.size()); return; print(s.size()); } } // differs: the message or its place
{ function f(s: string | undefined) { s = "a"; if (s === undefined) print(s.size()); } } // differs: the message or its place
{ function f(o: { a?: string }) { o.a = "a"; delete o.a; print(o.a.size()); } }
{ const no: false = false; const x: false = no && num(); }
{ const yes: true = true; const x: true = yes || num(); }
{ const n: number = 1; const x: number = n ?? "a"; }
{ const f = (o: { a?: string }) => { o.a = "a"; delete o["a"]; print(o.a.size()); }; }
{ const f = (o: { a?: string }) => { o.a = "a"; delete (o.a); print(o.a.size()); }; }
{ const f = (o: { a?: string }) => { delete o.a; print(o.a!.size()); }; }
{ const f = (s: string | undefined) => { s = undefined; print(s!.size()); }; }
{ const f = (s: string | undefined) => { s = undefined; print((s)!.size()); }; } // differs: the message or its place
{ const f = (o: { a?: { b?: string } }) => { delete o.a!.b; const n: undefined = o.a!.b; return n; }; }
{ const f = (o: { a: string }) => { delete (o.a); }; } // differs: the message or its place
{ const f = (o: { a: string }) => { delete o["a"]; }; }
