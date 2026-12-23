declare function num(): number;
declare function load(): string | undefined;
declare const b: boolean;
// ---
{ try { print(1); } catch (e) { const s: string = e; } }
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
{ function f(): string { try { return 1; } catch { return "a"; } } }
{ let s = load(); try { if (s === undefined) throw 1; } catch { s = ""; } print(s.size()); }
{ let s = load(); try { if (s === undefined) throw 1; } catch {} print(s.size()); }
{ let s = load(); try { if (s === undefined) throw 1; } finally {} print(s.size()); }
{ let s = load(); try { if (s === undefined) throw 1; } finally { print(s.size()); } }
{ let s: string | undefined = "a"; try { s = undefined; s = "b"; } catch { print(s.size()); } }
{ let s: string | undefined = "a"; try { print(s); } catch { print(s.size()); } }
{ let s: string | undefined = "a"; try { s = load(); s = "b"; } finally { s = "c"; } print(s.size()); }
{ let s: string | undefined = "a"; try { print(1); } catch { s = undefined; } print(s.size()); }
{ let s: string | undefined = "a"; try { print(1); } catch { s = undefined; return; } print(s.size()); }
{ function f() { let s: string | undefined = "a"; try { print(1); } catch { s = undefined; return; } print(s.size()); } }
{ function f() { let s: string | undefined = "a"; try { s = undefined; if (b) return; s = "b"; } finally { num(); } print(s.size()); } }
{ function f() { let s: string | undefined = "a"; try { try { s = undefined; if (b) return; s = "b"; } finally { num(); } } finally { print(s.size()); } } }
{ function f() { let s: string | undefined = "a"; try { try { s = undefined; s = "b"; } finally { num(); } } catch { print(s.size()); } } }
{ function f() { let s: string | undefined = "a"; try { try { s = undefined; s = "b"; } finally { s = "c"; } } catch { print(s.size()); } } }
{ function f() { let s: string | undefined = "a"; try { try { print(1); } catch { s = undefined; s = "b"; } } catch { print(s.size()); } } }
{ function f() { let s: string | undefined = "a"; try { const g = () => { s = undefined; }; } catch { print(s.size()); } } }
{ function f() { const s = load(); try { if (!s) return; } finally { num(); } print(s.size()); } }
{ function f() { const s = load(); try { if (!s) return; print(s.size()); } finally { print(s.size()); } } }
{ function f(o: { a?: string }) { o.a = "x"; try { delete o.a; } catch { print(o.a.size()); } } }
{ function f(o: { a?: string }) { o.a = "x"; try { num(); } catch { print(o.a.size()); } } }
{ function f(o: { a?: string }) { try { num(); } catch { return; } finally { o.a = "x"; } print(o.a.size()); } }
{ try { break; } catch {} }
{ try { continue; } catch {} }
{ while (b) { try { break; } catch { continue; } } }
{ const f = () => { try { return 1; } catch { return "a"; } }; const x: number = f(); }
{ const f = () => { try { return 1; } catch { return "a"; } }; const x: number | string = f(); }
{ const f = () => { try { return 1; } catch {} }; const x: number = f(); }
{ const f = () => { try { return 1; } finally { print(1); } }; const x: number = f(); }
{ const f = () => { try { return 1; } finally { return "a"; } }; const x: string = f(); }
{ function f(o: { a?: string }) { o.a = "x"; delete o.a; } }
{ function f(o: { a: string | undefined }) { o.a = undefined; delete o.a; } }
{ function f(o: { a: string }) { o.a = "x"; delete o.a; } }
