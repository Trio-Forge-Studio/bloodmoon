// Classes that come back to themselves through a class without a declaration, as when someone
// types `class A extends` above another class.
export {};
// ---
class a extends⏎class b extends a {}
class a extends⏎class extends a {}
class a extends class extends a {} {}
class a extends (class b extends a { x = 1 }) {} new a().x;
class a extends class extends class extends a {} {} {} new a();
class a extends (0 as unknown as typeof a) {}
function mix<T extends new (...args: any[]) => object>(B: T) { return class extends B {}; } class A extends mix(A) {}
const f = () => class extends a {}; class a extends f() {} // differs: what is said of `f` and of the class it makes is missing
