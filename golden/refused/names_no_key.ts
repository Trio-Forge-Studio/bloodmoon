// Names in brackets that give no member, and fields that a parameter of the constructor declares before them.
export {};
declare const wide: string;
// ---
interface I { [p in P](): 1 }
interface I { a: 2; [p in P](): 1 }
type T = { [p in P](): 1 };
declare class A { [p in P](): 1; } // differs: as TypeScript 7.1 judges it
class A { [p in P](): void; [p in P]() {} } // differs: as TypeScript 7.1 judges it
abstract class A { abstract [p in P](): void; } // differs: as TypeScript 7.1 judges it
class A { a = 1; [p in P]() {} } // differs: as TypeScript 7.1 judges it
declare class A { a: 1; private [1 + 1]; }
declare class A { a: 1; [1 + 1]; }
class A { private [1 + 1]; }
class A { declare private [1 + 1]; }
class A { declare [1 + 1]; }
class A { constructor(public x: any) {} x: number; } // differs: as TypeScript 7.1 judges it
class A { constructor(public x: number | undefined) {} x: number; } // differs: as TypeScript 7.1 judges it
class A { constructor(public x = 1) {} x: number; } // differs: as TypeScript 7.1 judges it
class A { constructor(public x = missing) {} x: number; } // differs: as TypeScript 7.1 judges it
class A { constructor(public x: number) {} x: number | undefined; } // differs: as TypeScript 7.1 judges it
class A { x: number; constructor(public x: any) {} } // differs: as TypeScript 7.1 judges it
class A { constructor(public x: any) {} static x: number; }
class A { constructor(x: any) {} x: number; }
class A { a = 1; [p in P]; } // differs: as TypeScript 7.1 judges it
class A { a = 1; static [p in P]; } // differs: as TypeScript 7.1 judges it
declare class A { a: 1; [p in P]; } // differs: as TypeScript 7.1 judges it
declare class A { a: 1; private [p in P]; } // differs: as TypeScript 7.1 judges it
declare class A { a: 1; static [1 + 1]; }
declare class A { a: 1; [1 + 1]: number; }
class A { x = missing; x: number = 1; } // differs: as TypeScript 7.1 judges it
class A { x: number = 1; x = missing; } // differs: as TypeScript 7.1 judges it
