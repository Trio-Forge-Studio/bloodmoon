// A setter behind another of its name, which has nothing to do with the getter before both, and a static `prototype`
// where nothing is run.
export {};
// ---
({ get a() { return 1; }, set a(v) {}, set a(v) {} });
({ get a() { return 1; }, set a(v) {}, set a(v: number) {} });
({ set a(v) {}, get a() { return 1; }, set a(v) {} });
({ set a(v: number) {}, set a(v) {} });
({ get a() { return 1; }, get a() { return 1; }, set a(v) {} });
class A { get x() { return 1; } set x(v) {} set x(v) {} }
class A { set x(v) {} get x() { return 1; } set x(v) {} }
class A { get x() { return 1; } set x(v) {} set x(v: number) {} }
class A { get x() { return 1; } static set x(v) {} set x(v) {} }
class A { x() {} get x() { return 1; } set x(v) {} }
class A { get x() { return 1; } x() {} set x(v) {} } // differs: as TypeScript 7.1 judges it
declare class A { static prototype: number; }
declare class A { static prototype(): void; }
declare namespace N { class A { static prototype: A; } }
class A { static prototype: number; }
class A { static declare prototype: number; }
