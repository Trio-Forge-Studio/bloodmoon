// A class whose constructor does not fit, compared once while its constructors are being worked out and once when they are known.
// The last three fit.
type Text = new (x: string) => {}; type Named = new () => { p: string };
declare class Doc<P> { p: P; } declare class DocX<P> { constructor(x: number); p: P }
declare function text<B extends Text>(b: B): any; declare function named<B extends Named>(b: B): any;
declare function bare(b: Text): any; declare function both(b: Named): any;
// ---
const z = new A(1); declare class A extends DocX<typeof I> {} declare class I extends text(A) {} text(A); // differs: as TypeScript 7.1 judges it
const z = A.prototype; declare class A extends DocX<typeof I> {} declare class I extends text(A) {} text(A); // wording: as TypeScript 7.1 says it
const z = A.prototype; declare class A extends DocX<typeof I> {} declare class I extends text(A) {} const s: Text = A; // wording: as TypeScript 7.1 says it
const z = A.prototype; declare class A extends DocX<typeof I> {} declare class I extends bare(A) {} const s: Text = A; // wording: as TypeScript 7.1 says it
const z = A.prototype; declare class A extends Doc<typeof I> {} declare class I extends named(A) {} named(A); // wording: as TypeScript 7.1 says it
const z = A.prototype; declare class A extends Doc<typeof I> {} declare class I extends both(A) {} const s: Named = A; // wording: as TypeScript 7.1 says it
const s: Text = A; declare class A extends DocX<typeof I> {} declare class I extends text(A) {} text(A); // differs: as TypeScript 7.1 judges it
const s: Text = A; declare class A extends DocX<typeof I> {} declare class I extends bare(A) {} const t: Text = A; // differs: as TypeScript 7.1 judges it
declare class A extends DocX<typeof I> {} declare class I extends bare(A) {} const s: Text = A; // differs: as TypeScript 7.1 judges it
declare class I extends bare(A) {} declare class A extends DocX<typeof I> {} const s: Text = A; // differs: as TypeScript 7.1 judges it
declare class A extends Doc<typeof I> {} declare class I extends both(A) {} const s: Named = A; // differs: as TypeScript 7.1 judges it
const z = A.prototype; declare class A<T> extends DocX<typeof I> { t: T } declare class I extends bare(A) {} const s: Text = A; // wording: as TypeScript 7.1 says it
type Any = new (...args: any[]) => {}; declare function bore(b: Any): any; declare class A extends Doc<typeof I> {} declare class I extends bore(A) {} // missed: 7.1.2 asks before the constructors are known, and they fit
type Any = new (...args: any[]) => {}; declare function bore(b: Any): any; declare class I extends bore(A) {} declare class A extends Doc<typeof I> {} // missed: 7.1.2 asks before the constructors are known, and they fit
type Any = new (...args: any[]) => {}; function make<B extends Any>(b: B) { return class extends b { more = 1 }; } class A extends Doc<typeof I> {} class I extends make(A) {} new I().more; new A(); // missed: 7.1.2 asks before the constructors are known, and they fit
