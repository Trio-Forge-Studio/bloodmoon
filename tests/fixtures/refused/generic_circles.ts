// Generic types that lead back to each other. Each has the variance that it has when it is asked first, whatever was asked before.
// ---
interface Node<T> { value: T; group: Group<T> } interface Group<T> { parent: Node<T[]> } declare const g: Group<number>; const h: Group<string> = g;
interface Node<T> { value: T; group: Group<T> } interface Group<T> { parent: Node<T[]> } declare const n: Node<"ok">; const w: Node<string> = n; declare const g: Group<number>; const h: Group<string> = g; // missed: 7.1.2 asked Node first and keeps what it found for Group on the way. The line before is the same question, asked alone
interface Node<T> { value: T; group: Group<T> } interface Group<T> { parent: Node<T[]> } declare const g: Group<"ok">; const h: Group<string> = g; declare const n: Node<number>; const w: Node<string> = n;
type A<T> = { take: (x: T) => void; b: B<T> }; type B<T> = { a: A<T[]> }; declare const a: A<"ok">; const x: A<string> = a;
type A<T> = { take: (x: T) => void; b: B<T> }; type B<T> = { a: A<T[]> }; declare const b: B<"ok">; const y: B<string> = b;
type A<T> = { take: (x: T) => void; b: B<T> }; type B<T> = { a: A<T[]> }; declare const a: A<string>; const x: A<"ok"> = a; declare const b: B<"ok">; const y: B<string> = b; // missed: 7.1.2 asked A first and keeps what it found for B on the way. The line before is the same question, asked alone
interface A<T> { v: T; b: B<T> } interface B<T> { c: C<T[]> } interface C<T> { a: A<T[]> } declare const a: A<"ok">; const x: A<string> = a; declare const c: C<number>; const z: C<string> = c; // missed: 7.1.2 asked A first and keeps what it found for C on the way
