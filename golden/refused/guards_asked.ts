// What a function says of its argument without a word of it, for who asks and only then. Nobody
// asks in the first cases, where the answer would take a minute.
export {};
// ---
export function f(x: EnumItem) { return x.IsA("BasePart"); }
export const f = (x: EnumItem) => x.IsA("BasePart");
const f = (x: string | number) => typeIs(x, "string"); const y: never = f;
const f = (x: string | number) => typeIs(x, "string"); const y: { a: never } = { a: f };
function f(x: string | undefined) { return x !== undefined; } const y: (x: string | undefined) => x is undefined = f;
const g = <T>(q: T) => (x: T | undefined) => x !== undefined; const y: never = g(1);
const g = <T>(x: T | undefined) => x !== undefined; const y: never = g; const z: never = g<number>;
class A { m(x: string | number) { return typeIs(x, "string"); } } const y: { m: never } = new A();
const f = (x: string | number) => typeIs(x, "string"); const g = (x: string | number) => f(x); const y: never = g;
