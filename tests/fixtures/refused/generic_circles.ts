// Generic types that lead back to each other. Each circle counts as from its first type on, whatever was asked before.
// ---
interface Node<T> { value: T; group: Group<T> } interface Group<T> { parent: Node<T[]> } declare const g: Group<number>; const h: Group<string> = g; // missed: the types of a circle count as from the first one on, and TypeScript 7.1.2 takes this where that one was asked first
interface Node<T> { value: T; group: Group<T> } interface Group<T> { parent: Node<T[]> } declare const n: Node<"ok">; const w: Node<string> = n; declare const g: Group<number>; const h: Group<string> = g;
interface Node<T> { value: T; group: Group<T> } interface Group<T> { parent: Node<T[]> } declare const g: Group<"ok">; const h: Group<string> = g; declare const n: Node<number>; const w: Node<string> = n;
type A<T> = { take: (x: T) => void; b: B<T> }; type B<T> = { a: A<T[]> }; declare const a: A<"ok">; const x: A<string> = a;
type A<T> = { take: (x: T) => void; b: B<T> }; type B<T> = { a: A<T[]> }; declare const b: B<"ok">; const y: B<string> = b; // missed: the types of a circle count as from the first one on, and TypeScript 7.1.2 takes this where that one was asked first
type A<T> = { take: (x: T) => void; b: B<T> }; type B<T> = { a: A<T[]> }; declare const a: A<string>; const x: A<"ok"> = a; declare const b: B<"ok">; const y: B<string> = b;
interface A<T> { v: T; b: B<T> } interface B<T> { c: C<T[]> } interface C<T> { a: A<T[]> } declare const a: A<"ok">; const x: A<string> = a; declare const c: C<number>; const z: C<string> = c;
