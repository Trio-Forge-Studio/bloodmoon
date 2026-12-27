export {};
declare function none(value: never): void;
declare function takes(value: { a: string }): void;
// ---
none({ #x: 1 });
none({ #x() {} });
none({ get #x() { return 1; } });
none({ a: 1, #x: 1, b: 2 });
none({ #x: 1, #y: 2 });
takes({ #x: 1 });
takes({ #a: "a" });
takes({ a: 1, #x: 1 });
const o = { #x: 1 }; const n: string = o;
const o = { #x: 1 }; o.x = 1;
const o = { ...{ #x: 1 }, a: 1 }; none(o);
class A { #x = 1; m() { none({ #x: 1 }); } }
class A { m() { none({ #x: 1, a: 1 }); } }
let key = "a"; none({ #x: 1, [key]: "a" }); // wording: TypeScript lists `[key]` with its own type
none({ "#x": 1 }); // wording: TypeScript puts the quotes around a text like a private name
none({ ["#x"]: 1 }); // wording: TypeScript puts the quotes around a text like a private name
