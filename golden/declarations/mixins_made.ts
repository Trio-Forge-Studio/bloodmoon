// Classes that a function makes out of the one it is given: what the class has comes before what it extends.
class Base { n = 1; }
class Gen<T> extends Base { t?: T; }
function mix<T extends new (...args: any[]) => Base>(B: T) { return class extends B { mixed = 1; }; }
function two<T extends new (...args: any[]) => Base>(B: T) { class In extends B { second = "a"; static made = 1; } return In; }
export class A extends mix(Base) {}
export class B extends mix(Gen)<number> { own = 1; }
export class C extends two(mix(Base)) {}
export const d = mix(Gen<string>);
export const e = mix(class { n = 2; });
export const f = () => two(Base);
export function g<T extends new (...args: any[]) => Base>(B: T) { return mix(two(B)); }
