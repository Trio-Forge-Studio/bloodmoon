// ---
let a: any[[]];
let a: any[null];
let a: any[undefined];
let a: any[{ x: 1 }];
let a: any[() => void];
let a: any[unknown];
let a: any["a" | true];
let a: any[string | object];
let a: any[bigint];
let a: any[void];
let a: any[never] = 1; print(a);
type Of<K> = any[K]; let a: Of<1>;
