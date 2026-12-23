interface Box { v: number }
declare const box: Box;
declare const flag: boolean;
// ---
{ const f = () => f; f()()(); }
{ const f = (n: number) => (n > 0 ? f(n - 1) : 0); f(1); } // differs: the message or its place
{ const f = (n: number): number => (n > 0 ? f(n - 1) : 0); f(1).idiv(2); }
{ function f(n: number) { if (n > 0) f(n - 1); } f(1); }
{ function f(n: number) { const y = f(n - 1); return y; } f(1); } // wording: the message
{ function f(n: number) { const y = f(n - 1); print(y); return "a"; } f(1).size(); }
{ function f(n: number) { print(f(n - 1)); return 1; } const s: string = f(1); } // differs: the message or its place
{ function f(n: number) { if (n > 0) return f(n - 1); return 1; } const s: string = f(1); } // differs: the message or its place
{ function f(n: number) { return f(n - 1); } f(1); }
{ function f(n: number) { return [f(n - 1)]; } f(1); } // wording: the message
{ function f(n: number) { return g(n); } function g(n: number) { return f(n); } g(1); } // wording: the message
{ function f(n: number) { return g(n); } function g(n: number) { f(n); return 1; } const s: string = f(1); } // differs: the message or its place
{ const o = { f: () => o.f() }; o.f(); } // differs: the message or its place
{ const o = { f() { return this.f(); } }; o.f(); } // wording: the message
{ const o = { f() { return this.g(); }, g() { return 1; } }; const s: string = o.f(); } // differs: the message or its place
{ const x = x1(); function x1() { return x; } } // wording: the message
{ const o = { v: 1, f() { return this.v; }, g: function () { return this.v; } }; const s: string = o.g(); } // differs: the message or its place
{ const o = { v: 1, f() { return this.w; } }; } // differs: the message or its place
{ const o = { v: 1, f() { return () => this.v; } }; const s: string = o.f()(); } // differs: the message or its place
{ const o: { v: number; f(): string } = { v: 1, f() { return this.v; } }; } // wording: the lines under the message
{ const o: { f(): string } & ThisType<{ q: string }> = { f() { return this.q; } }; }
{ const o: { f(): string } & ThisType<{ q: string }> = { f() { return this.z; } }; } // differs: the message or its place
{ const o: { i: { f(): string } } & ThisType<{ q: number }> = { i: { f() { return this.q; } } }; } // wording: the lines under the message
{ function f() { return this; } f(); }
{ const f = function () { return this; }; f(); }
{ const f: (this: Box) => number = function () { return this.v; }; }
{ const f: (this: Box) => number = function () { return this.w; }; } // differs: the message or its place
{ function f(this: Box) { return this.v; } f(); }
{ function f(this: Box) { return this.v; } const o = { v: 1, f }; o.f(); }
{ function f(this: Box) { return this.v; } const o = { w: 1, f }; o.f(); } // differs: the message or its place
{ function f(this: void) { return 1; } const o = { w: 1, f }; o.f(); }
{ const o = { v: 1, f(): void {} }; o.f = function () { const s: string = this.v; }; } // differs: the message or its place
{ function f(a: number): number; function f(a: string): string; function f(a: unknown): unknown { return a; } f(true); } // differs: the message or its place
{ function f(a: number): number; function f(a: string): string; function f(a: number | string): number | string { return a; } const s: string = f(1); } // differs: the message or its place
{ function f() { return; } const s: string = f(); } // differs: the message or its place
{ function f() { if (flag) return; return 1; } const n: number = f(); } // differs: the message or its place
{ const f: () => undefined = () => { return; }; }
{ const f: () => undefined = () => {}; }
{ const f: (a: number) => void = (a, b) => {}; } // differs: the message or its place
{ const f: ((a: number) => void) | ((a: string) => void) = (a) => {}; }
{ const f: ((a: number) => number) | ((a: number) => string) | undefined = (a) => a; }
{ const f: { (a: number): void; (a: string): void } = (a) => { const n: number = a; }; } // differs: the message or its place
{ const f: (...a: number[]) => void = (...a) => { const s: string = a; }; } // differs: the message or its place
{ const f: (a: number, b: string) => void = (...a) => { const s: string = a[1]; }; }
{ const f: (a: number, b: string) => void = (...a) => { const s: string = a[0]; }; } // differs: the message or its place
{ const f: (a?: number) => void = (a = 1) => { const s: string = a; }; } // differs: the message or its place
