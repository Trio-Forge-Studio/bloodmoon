// ---
const a: { a?: never; b?: [x?: never] } = 1;
// ---
declare let a: <T>() => T extends { a: string | undefined } ? 0 : 1;⏎let b: <T>() => T extends { a?: string } ? 0 : 1 = a;
// ---
class A<T = number> { value!: T; child!: InstanceType<typeof B<A<T>>>; }⏎class B<T extends A = A> { parent!: T; }
// ---
type Kept<K extends string> = { [P in K as P extends `_${string}` ? P : never]: P }; type Twice<K extends string> = { [P in keyof Kept<K> as P extends `__${string}` ? P : never]: P };⏎function f<K extends string>(kept: Twice<K>, key: keyof Twice<K>, one: keyof Kept<K>) { const name: `_${string}` = key; const other: `_${string}` = one; const last: 1 = kept[key]; }
