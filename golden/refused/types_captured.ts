declare function get(): string | undefined;
declare function take(s: string): void;
declare function num(): number;
declare function run(f: () => void): void;
declare const xs: Array<number>;
// ---
{ let s = get(); if (s) { run(() => take(s)); s = undefined; } } // wording: the message
{ let s = get(); s = "a"; run(() => take(s)); }
{ let s = get(); if (s) { run(() => { take(s); s = undefined; }); } } // wording: the message
{ let s = get(); if (num() > 1) { s = "a"; run(() => take(s)); } } // wording: the message
{ let s = get(); s = "a"; function f() { take(s); } f(); } // wording: the message
{ let s = get(); s = "a"; class A { m() { take(s); } } print(A); } // wording: the message
{ let s = get(); s = "a"; const o = { m() { take(s); }, get: () => take(s) }; print(o); }
{ let s = get(); s = "a"; const A = class { m() { take(s); } f = take(s); }; print(A); } // wording: the message
{ let s = get(); while (num() > 1) { s = "a"; run(() => take(s)); } } // wording: the message
{ let s = get(); for (s = "a"; num() > 1; ) { run(() => take(s)); } } // wording: the message
{ let s = get(); for (const x of xs) s = "a"; s ??= "b"; run(() => run(() => take(s))); }
{ let o: { a?: string } = {}; o.a = "a"; run(() => take(o.a)); } // wording: the message
{ const o: { a?: string } = {}; o.a = "a"; run(() => take(o.a)); } // wording: the message
{ let x: number; run(() => print(x)); }
{ let x: number; run(() => print(x)); x = 1; }
{ let x: number; x = 1; run(() => print(x)); }
{ let x: number; run(() => { x = 1; }); print(x); }
{ let x: number; function f() { print(x); } f(); }
{ let x: number; (() => { print(x); })(); }
{ let x: number; (() => { x = 1; })(); print(x); }
{ let x: number; x += 1; }
{ let x: number; x++; }
{ let x: number; x++; print(x); }
{ let x: number | undefined; x += 1; }
{ let x: string; x ??= "a"; }
{ let x: number; x ||= 1; print(x); }
{ let x: number; if (num() > 1) x = 1; x -= 1; }
{ const f = (s?: string) => { s = s ?? "a"; return () => take(s); }; print(f); }
{ const f = (s?: string) => { if (!s) return; return () => { take(s); return () => take(s); }; }; print(f); }
{ const f = (s?: string) => { if (!s) return; const g = () => take(s); ({ s } = { s: "b" }); return g; }; print(f); } // wording: the message
{ class A { a: number; constructor() { this.a += 1; } } print(A); } // differs: the message or its place
{ class A { a: number; constructor() { this.a++; } } print(A); } // differs: the message or its place
{ let x: number; const o = { m() { print(x); } }; print(o); }
{ let x: number; function f() { x++; } f(); }
{ let x: number; function f() { print(x); } x += 1; f(); }
{ let x: number; function f() { print(x); run(() => { x = 1; }); } f(); }
{ let x: number | undefined; function f() { print(x); } f(); }
{ for (let x of xs) { function f() { print(x); } f(); } }
{ let x!: number; function f() { print(x); } f(); }
{ let x: number; function f() { print(x); } ({ x } = { x: 1 }); f(); }
{ let x: number; class A { m() { return x; } } print(A); }
