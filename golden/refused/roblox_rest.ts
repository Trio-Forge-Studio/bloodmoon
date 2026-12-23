// What roblox-ts refuses and no other file here has.
declare const pair: [number, string];
declare const maybePair: [number, string] | Array<number>;
declare const gen: Iterable<number>;
declare const either: Array<number> | Set<number>;
declare const word: string;
declare function lua(): LuaTuple<[number, string]>;
declare function wants(callback: () => [number, string]): void;
declare function takesLua(callback: () => LuaTuple<[number, string]>): void;
// ---
print(pair.length);
print(pair["length"]);
print(maybePair.length); // differs: the message or its place
{ const { length } = pair; print(length); }
{ const { length: n } = pair; print(n); }
{ const { ["length"]: n } = pair; print(n); }
1n;
print(1n);
print(-1n); // differs: the message or its place
const big: bigint = 1n; // differs: the message or its place
print({ a: 1n }.a);
import(word);
import("a" + "b");
import(`${word}`);
for (const x of gen) print(x);
for (const x of either) print(x);
print([...gen]);
print([...either]);
{ const [a] = gen; print(a); }
{ const [a] = either; print(a); }
for (const x of pair) print(x);
class Table extends Map<string, number> {}
class List extends Array<number> {}
class Bag extends Set<number> {}
class Late extends Promise<number> {}
{ const Local = class extends Map<string, number> {}; print(Local); }
print(Map);
{ const make = Set; print(make); }
wants(lua);
takesLua(() => pair);
{ const get: () => [number, string] = lua; print(get); }
{ const get: () => LuaTuple<[number, string]> = () => pair; print(get); }
