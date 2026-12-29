declare const m: Map<string, number>;
declare const rm: ReadonlyMap<string, number>;
declare const wm: WeakMap<object, string>;
declare const s: Set<number>;
declare const rs: ReadonlySet<number>;
declare const ws: WeakSet<object>;
declare const key: object;
declare function getMap(): Map<string, number>;
declare function getSet(): Set<number>;
declare function visit(value: number, key: string): void;
declare const holder: { m: Map<string, number>; s?: Set<number>; list: Array<Set<number>> };
let changing = m;
let i = 0;

// As values.
const empty = m.isEmpty();
const size = m.size();
const has = m.has("a");
const got = m.get("a");
const gone = m.delete("a");
const chained = m.set("a", 1).set("b", 2);
const cleared = m.clear();
print(m.size() + s.size(), rm.size() > 0 ? rm.get("x") : 0);
print(getMap().delete("a"), getMap().set("a", 1), getMap().get("b"), getMap().has("c"));
print(s.has(1), s.add(2), s.add(3).add(4).size(), s.delete(1 + 2), s.clear(), s.isEmpty());
print(rs.isEmpty(), rs.has(5), ws.has(key), wm.get(key), wm.has(key));
const each = m.forEach((v, k) => print(v, k));
const eachToo = getSet().forEach((v, w, all) => print(v, w, all.size()));

// As statements.
m.isEmpty();
m.size();
m.has("a");
m.get("a");
m.delete("a");
m.set("a", 1);
m.set("a", 1).set("b", 2);
m.clear();
getMap().delete("a");
getMap().set("a", 1);
getMap().clear();
s.add(1);
s.add(1).add(2);
s.delete(1);
s.clear();
ws.add(key);
wm.set(key, "x");
m.forEach(visit);
rm.forEach((v, k, all) => {
	print(v, k, all.get(k));
});
s.forEach(v => print(v));
getMap().forEach(visit);

// Order of evaluation.
m.set(`k${i++}`, i++);
m.set(`k${i}`, i);
changing.set("a", i++);
changing.get(i++ > 1 ? "a" : "b");
s.add(i++);
s.has(++i);
s.delete(i + 1);
const removed = s.delete(i + 1);
const removedToo = holder.m.delete("a" + "b");
holder.m.set("a", holder.list[0].size());
holder.list[i].add(holder.m.get("a")!);
print(holder.s?.has(1), holder.s?.size(), holder.s?.add(3));
holder.s?.add(1);
holder.s?.delete(1);
holder.s?.clear();
if (m.has("a") && m.get("a")! > 1) print("both");
if (m.get("a")) print("truthy");
for (let n = 0; n < m.size(); n++) print(n);
while (s.size() > 1) s.delete(1);

interface Named extends Map<string, string> {
	name: string;
}
declare const named: Named;
named.set("a", named.name);
for (const [k, v] of named) print(k, v);
function generic<K, V, M extends Map<K, V>>(map: M, k: K) {
	return map.get(k);
}
generic(m, "a");
print(identity(1), identity(m), identity(i++), identity(m.get("a")));
identity(m).set("a", 1);
