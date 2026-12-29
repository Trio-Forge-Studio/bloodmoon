export {};
type Un<T> = T extends { b: infer Z; a: infer A } ? [Z | A, A | Z] : never;
declare const un: Un<{ a: "x"; b: 1 }>;
function gen<Z, A>(z: Z, a: A) { const either = math.random() > 0.5 ? z : a; const list = [either, z, a, "s", 1, undefined]; return { either, list }; }
function gen2<A, Z>(z: Z, a: A) { return math.random() > 0.5 ? z : a; }
function gen3<A extends string, Z extends number>(k: A, i: Z, o: Record<string, Z>) { return math.random() > 0.5 ? o[k] : math.random() > 0.5 ? k : i; }
function strs<A extends string, Z extends string>(z: Z, a: A) { return math.random() > 0.5 ? (`${z}!` as `${Z}!`) : math.random() > 0.5 ? (`${a}!` as `${A}!`) : (a as unknown as Uppercase<A> | Lowercase<Z>); }
print(un, gen(1, "a"), gen2(1, "a"), gen3("a", 1, {}), strs("a", "b"), gen, gen2, gen3, strs);
