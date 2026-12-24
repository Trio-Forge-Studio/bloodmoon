declare const list: number[];
declare const map: Map<string, number>;
interface Bag<T extends defined> extends ReadonlyArray<T> { first: T }
interface Dict<V> extends Map<string, V> { label: string }
declare const bag: Bag<number>;
declare const dict: Dict<number>;
// ---
print(list.size?.());
print(map?.get?.("a"));
class Mine extends Array<number> {}
class Mine extends Map<string, number> {}
const f = list.size;
const { push } = list;
for (const x of bag) print(x);
for (const [k] of dict) print(k);
const [x] = bag;
print([...bag]);
