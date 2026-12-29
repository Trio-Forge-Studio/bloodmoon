// Classes given to a base that takes their keys.
export {};
type Rest<T> = Pick<T, Exclude<keyof T, keyof Model>>;
class Model<A = unknown> { createdAt = 1; attributes!: A; }
class Auto<T> extends Model<Rest<T>> { save(a: Rest<T>) {} }
type Named<T> = { [K in keyof T]: T[K] extends Callback ? never : K }[keyof T];
class Keyed<K> { key!: K; }
class Fields<T> extends Keyed<Named<T>> { set(key: Named<T>) {} }
// ---
class Person extends Auto<Person> { age = 1; toJson() { const k: keyof this = "createdAt"; return k; } } const n: number = new Person().attributes; // differs: as TypeScript 7.1 judges it
class Person extends Auto<Person> { age = 1; } new Person().save({ age: "a" }); const k: keyof Person = "none"; // differs: as TypeScript 7.1 judges it
class Door extends Fields<Door> { open = false; toggle() {} } const n: number = new Door().key; // differs: as TypeScript 7.1 judges it
class Door extends Fields<Door> { open = false; } class Gate extends Fields<Gate> { width = 1; door!: Door; } const n: number = new Gate().key; const m: number = new Gate().door.key; // differs: as TypeScript 7.1 judges it
interface Row<T> extends Keyed<Named<T>> { id: number } interface Item extends Row<Item> { price: number } declare const i: Item; const n: boolean = i.key; // differs: as TypeScript 7.1 judges it
