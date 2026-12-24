declare const s: string;
// ---
class A { x = 1; readonly x = 2; }
class A { static x = 1; private static x = 2; }
class A { static x = 1; static x = "a"; static x() {} }
class A { x?: number; x: number = 1; }
class A { x = 1; x = 2; x = "a"; }
class A { x: number = 1; private x: string = ""; y = 1; protected y = 1; }
class A { x: number = 1; x() {} }
class A { x() {} x: number = 1; }
class A { constructor(public x: number) {} x: string = ""; }
class A { x: string = ""; constructor(public x: number, private readonly z = 1) {} readonly z = 2; }
class A { get x() { return 1; } x = "a"; }
class A { get x() { return 1; } get x() { return 2; } }
class A { "x" = 1; x = "a"; }
class A { abstract x: number; x = "a"; }
abstract class A { abstract x: number; x = "a"; }
class A { x; x: number = 1; }
class A { x!: number; x!: number; }
class A { 1 = 1; "1" = "a"; }
class A { declare x: number; x: number = 1; }
class A { #x = 1; #x = 2; }
class A { x() {} x() {} x = 1; }
class A { set x(v: number) {} x = "a"; get x() { return 1; } }
class A { x = 1; static x = "a"; y() {} static y = 2; }
class A { x?: number; x?: number | undefined; [s]: number = 1; }
class A { x() {} get x() { return 1; } }
class A { constructor(public x = 1, private x = 2) {} }
class A { x = 1; constructor(x: number); constructor(public x: number) {} }
declare class A { x: number; x: string; m(): void; m: number; }
class A { m(): void; m(n: number): void; m(n?: number) {} m = 1; }
