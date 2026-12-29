declare const s: string;
// ---
class A { x = 1; readonly x = 2; } // differs: as TypeScript 7.1 judges it
class A { static x = 1; private static x = 2; } // differs: as TypeScript 7.1 judges it
class A { static x = 1; static x = "a"; static x() {} }
class A { x?: number; x: number = 1; } // differs: as TypeScript 7.1 judges it
class A { x = 1; x = 2; x = "a"; } // differs: as TypeScript 7.1 judges it
class A { x: number = 1; private x: string = ""; y = 1; protected y = 1; } // differs: as TypeScript 7.1 judges it
class A { x: number = 1; x() {} }
class A { x() {} x: number = 1; } // differs: as TypeScript 7.1 judges it
class A { constructor(public x: number) {} x: string = ""; } // differs: as TypeScript 7.1 judges it
class A { x: string = ""; constructor(public x: number, private readonly z = 1) {} readonly z = 2; } // differs: as TypeScript 7.1 judges it
class A { get x() { return 1; } x = "a"; } // differs: as TypeScript 7.1 judges it
class A { get x() { return 1; } get x() { return 2; } }
class A { "x" = 1; x = "a"; } // differs: as TypeScript 7.1 judges it
class A { abstract x: number; x = "a"; } // differs: as TypeScript 7.1 judges it
abstract class A { abstract x: number; x = "a"; } // differs: as TypeScript 7.1 judges it
class A { x; x: number = 1; } // differs: as TypeScript 7.1 judges it
class A { x!: number; x!: number; } // differs: as TypeScript 7.1 judges it
class A { 1 = 1; "1" = "a"; } // differs: as TypeScript 7.1 judges it
class A { declare x: number; x: number = 1; } // differs: as TypeScript 7.1 judges it
class A { #x = 1; #x = 2; } // differs: as TypeScript 7.1 judges it
class A { x() {} x() {} x = 1; } // differs: as TypeScript 7.1 judges it
class A { set x(v: number) {} x = "a"; get x() { return 1; } }
class A { x = 1; static x = "a"; y() {} static y = 2; }
class A { x?: number; x?: number | undefined; [s]: number = 1; } // differs: as TypeScript 7.1 judges it
class A { x() {} get x() { return 1; } }
class A { constructor(public x = 1, private x = 2) {} }
class A { x = 1; constructor(x: number); constructor(public x: number) {} } // differs: as TypeScript 7.1 judges it
declare class A { x: number; x: string; m(): void; m: number; } // differs: as TypeScript 7.1 judges it
class A { m(): void; m(n: number): void; m(n?: number) {} m = 1; } // differs: as TypeScript 7.1 judges it
