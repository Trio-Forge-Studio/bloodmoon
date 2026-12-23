export {};
// ---
{ function f(a: number): number; function f(a: string): string; function f(a: any): any { return a; } f(1).idiv(2); f("a").size(); }
{ function f(a: number): number; function f(a: string): string; function f(a: number): number { return a; } }
{ function f(a: number): number; function f(a: number): string; function f(a: number): number { return a; } }
{ function f(a: number): void; function f(a: number, b: number): void; function f(a: number, b: number): number { return a; } }
{ function f(a: number): void; function f(a: number, b?: number): number { return a; } f(1); }
{ function f(a: number): number; function f(a: number, b?: number): number { return a; } f(1, 2); } // differs: the message or its place
{ function f<T>(a: T): T; function f<T>(a: T, b?: T): T { return a; } f(1).idiv(2); }
{ function f(a: number): number; }
{ function f(a: number): number; function f(a: string): string; }
{ function f(a: number): number; const x = 1; function f(a: number): number { return a; } }
{ function f(a: number): number; function g(a: number): number { return a; } }
{ function f(a: number): number { return a; } function f(a: number): number { return a; } }
{ function f(a: number): number { return a; } function f(a: number): number; }
{ const f = 1; function f() {} } // differs: the message or its place
