// ---
const a: { a?: never; b?: [x?: never] } = 1;
// ---
declare let a: <T>() => T extends { a: string | undefined } ? 0 : 1;⏎let b: <T>() => T extends { a?: string } ? 0 : 1 = a;
// ---
class A<T = number> { value!: T; child!: InstanceType<typeof B<A<T>>>; }⏎class B<T extends A = A> { parent!: T; }
