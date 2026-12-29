export {};
// Methods a project adds to an interface whose methods are all macros: roblox-ts has none for them.
declare const text: string; declare const list: number[]; declare const map: Map<string, number>; declare const set: Set<string>;
// ---
declare global { interface String { foo(): void } } text.foo(); // differs: roblox-ts crashes
declare global { interface String { foo(): void } } "a"["foo"](); // differs: roblox-ts crashes
declare global { interface Array<T> { foo(): T } } list.foo(); // differs: roblox-ts crashes
declare global { interface ReadonlyArray<T> { "size"(): number } } list.size(); // differs: roblox-ts crashes
declare global { interface ReadonlyArray<T> { "foo"(): T } } list.foo(); // differs: roblox-ts crashes
declare global { interface Map<K, V> { "foo-bar"(): void } } map["foo-bar"](); // differs: roblox-ts crashes
declare global { interface Set<T> { get(): T } } set.get(); // differs: roblox-ts crashes
declare global { interface ReadonlySet<T> { push(x: T): void } } set.push("a"); // differs: roblox-ts crashes
declare global { interface WeakMap<K, V> { foo(): void } } new WeakMap<object, number>().foo(); // differs: roblox-ts crashes
declare global { interface WeakSet<T> { has(x: 1): void } } new WeakSet<object>().has(1); // differs: roblox-ts crashes
