// rules: no-ex-assign
declare function use(...args: Array<unknown>): number;
declare const list: Array<unknown>;
let e: unknown = 1;
e = 2;

// Written to.
try { use(); } catch (e) { e = 1; }
try { use(); } catch (e) { (e) = 1; }
try { use(); } catch (e) { (e as unknown) = 1; }
try { use(); } catch (e) { (<unknown>e) = 1; }
try { use(); } catch (e) { e! = 1; }
try { use(); } catch (e: any) { e += 1; }
try { use(); } catch (e: any) { e ??= 1; }
try { use(); } catch (e: any) { e++; --e; (e)--; e!++; }
try { use(); } catch (e) { [e] = list; }
try { use(); } catch (e) { [e = 1] = list; }
try { use(); } catch (e) { [, [e = 1, ...e] = [2]] = list as never; }
try { use(); } catch (e) { ({ e } = { e: 1 }); }
try { use(); } catch (e) { ({ e = 2 } = { e: 1 }); }
try { use(); } catch (e) { ({ a: e = 2 } = { a: 1 }); }
try { use(); } catch (e) { ({ a: { b: e }, ...e } = { a: { b: 1 } } as never); }
try { use(); } catch (e) { [(e)] = list; }
try { use(); } catch (e) { for (e of list) {} }
try { use(); } catch (e) { for ([e] of [list]) { use(e); } }
try { use(); } catch (e) { () => { e = 1; }; }
try { use(); } catch (e) { function inner() { e = 1; } use(inner); }
try { use(); } catch (e) { e = use(e = 1); }
try { use(); } catch ({ e, b: [c = 1, ...d], ...rest }: any) { e = 1; c = 2; d = 3; rest = 4; }
try { use(); } catch (e) { try { e = 1; } catch (f) { e = 2; f = 3; } finally { e = 4; } }
try { use(); } catch (e) { switch (e) { case (e = 1): e = 2; } }

// Left alone.
try { use(); } catch { e = 1; }
try { use(); } catch (e) { use(e); }
try { use(); } catch (e: any) { e.a = 1; e["b"] = 2; e.c++; [e.d] = list; ({ a: e.a } = { a: 1 }); }
try { use(); } catch (e) { { let e = 1; e = 2; } }
try { use(); } catch (e) { (e: number) => { e = 1; }; }
try { use(); } catch (e) { function e2(e: number) { e = 1; } use(e2); }
try { use(); } catch (e) { for (let e of list) { e = 1; } }
try { use(); } catch (e) { for (let e = 1; e < 2; e++) { e = 1; } }
try { use(); } catch (e) { const a = { e: 1 }; a.e = 2; use({ e }); }
try { use(); } catch ({ e = 1 }: any) { use(e); }
try { e = 1; } catch (e) { use(e); } finally { e = 2; }
try { use(); } catch (e) { class A { e = 1; m() { this.e = 2; } } use(A); }
try { use(); } catch (e) { enum E { e = 1, f = e } use(E); }
