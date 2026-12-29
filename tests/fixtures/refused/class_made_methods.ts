export {};
// What TypeScript takes for a method where a class overrides one, and the `prototype` every class has.
interface Shown { show(): string }
// ---
interface A extends Readonly<Shown> {} class A {} class B extends A { show() { return "b"; } }
interface A extends Shown {} class A {} class B extends A { show() { return "b"; } }
type Twice = Shown & { show(): string }; interface A extends Twice {} class A {} class B extends A { show() { return "b"; } }
type Twice = Shown & Readonly<Shown>; interface A extends Twice {} class A {} class B extends A { show() { return "b"; } }
type Twice = Shown & Partial<Shown>; interface A extends Twice {} class A {} class B extends A { show() { return "b"; } }
const o = { show() { return "a"; } }; type O = typeof o; interface A extends O {} class A {} class B extends A { show() { return "b"; } }
const o = { show: () => "a" }; type O = typeof o; interface A extends O {} class A {} class B extends A { show() { return "b"; } }
const o = { show() { return "a"; } }; const p = { ...o }; type O = typeof p; interface A extends O {} class A {} class B extends A { show() { return "b"; } }
const o = { show() { return "a"; } } as const; type O = typeof o; interface A extends O {} class A {} class B extends A { show() { return "b"; } }
declare const yes: boolean; const o = { show() { return "a"; } }; const p = { ...(yes && o) }; type O = typeof p; interface A extends O {} class A {} class B extends A { show() { return "b"; } }
const o = { show() { return "a"; } }; type O = typeof o; interface A extends O {} class A {} class B extends A { show = () => "b"; }
interface A extends Readonly<Shown> {} class A {} class B extends A { show = () => "b"; }
interface A extends Readonly<Shown> {} class A {} class B extends A { get show() { return () => "b"; } }
class A { prototype() {} }
class A { "prototype"() {} }
class A { ["prototype"]() {} }
class A { prototype = 1; }
class A { static prototype() {} }
interface A { prototype(): void } class A {}
abstract class A { abstract prototype(): void }
class A {} class B extends A { prototype(): void; prototype(x?: number) {} }
