// `==` keeps what JavaScript converts before it compares, and `typeof x === "symbol"` says what `x` is.
export {};
enum Level { Low, High } enum Word { A = "a", B = "b" }
declare let sn: string | number; declare let sb: string | boolean; declare let nb: number | boolean; declare let snu: string | number | undefined; declare let sbig: string | bigint; declare let lits: "a" | 1 | true; declare let ln: Level | string; declare let obj: { a: number } | string; declare let mixed: string | { b: 1 };
declare let s: string; declare let n: number; declare let b: boolean; declare let sorn: string | number; declare let big: bigint; declare let u: unknown; declare let empty: {}; declare let any: any; declare let held: { v: string; k: 1 } | { v: number; k: 2 };
declare let sym: symbol; declare let ssym: string | symbol; declare const own: unique symbol; declare let osym: typeof own | number; declare let osy: symbol | undefined;
declare function wants(x: never): void; declare function takes(x: symbol): void;
// ---
if (sn == s) { wants(sn); } else { wants(sn); }
if (sn == n) { wants(sn); }
if (n == sn) { wants(sn); }
if (sn != n) { wants(sn); } else { wants(sn); }
if (sn === n) { wants(sn); } else { wants(sn); }
if (sn !== n) { wants(sn); } else { wants(sn); }
if (sb == b) { wants(sb); }
if (sb == s) { wants(sb); }
if (sb === s) { wants(sb); }
if (nb == b) { wants(nb); } else { wants(nb); }
if (nb == s) { wants(nb); }
if (b == n) { wants(b); }
if (snu == n) { wants(snu); }
if (snu == s) { wants(snu); } else { wants(snu); }
if (sbig == big) { wants(sbig); }
if (sbig == n) { wants(sbig); }
if (sn == "a") { wants(sn); }
if (sn == 1) { wants(sn); } else { wants(sn); }
if (sb == true) { wants(sb); } else { wants(sb); }
if (lits == n) { wants(lits); }
if (lits == b) { wants(lits); }
if (lits == s) { wants(lits); }
if (ln == n) { wants(ln); }
if (ln == s) { wants(ln); }
if (ln == Level.Low) { wants(ln); }
if (sn == Word.A) { wants(sn); }
if (sn == sorn) { wants(sn); }
if (sb == sorn) { wants(sb); }
if (obj == s) { wants(obj); }
if (obj == n) { wants(obj); }
if (mixed == b) { wants(mixed); }
if (u == n) { wants(u); }
if (u == s) { u.length; }
if (empty == n) { wants(empty); }
if (any == n) { wants(any); }
if (held.v == n) { wants(held); }
if (held.v === n) { wants(held); }
if (held.v == n) { wants(held.v); }
function f<T extends string | number>(t: T) { if (t == n) { wants(t); } }
function f(level: string | number) { while (level == n) { const only: number = level; } return level; }
if (sn == n) { const both: string | number = sn; }
if (u == n) { const more: unknown = u; }
if (typeof u === "symbol") { wants(u); } else { wants(u); }
if (typeof empty === "symbol") { wants(empty); } else { wants(empty); }
if (typeof any === "symbol") { wants(any); } else { wants(any); }
if (typeof ssym === "symbol") { wants(ssym); } else { wants(ssym); }
if (typeof osym === "symbol") { wants(osym); } else { wants(osym); }
if (typeof osy === "symbol") { wants(osy); } else { wants(osy); }
if (typeof osy !== "symbol") { wants(osy); }
if (typeof sn === "symbol") { wants(sn); }
if (typeof sym === "symbol") { wants(sym); } else { wants(sym); }
function f<T>(t: T) { if (typeof t === "symbol") { wants(t); } }
function f<T extends string | symbol>(t: T) { if (typeof t === "symbol") { wants(t); } }
switch (typeof u) { case "symbol": wants(u); break; case "string": case "number": wants(u); break; default: wants(u); }
switch (typeof empty) { case "symbol": takes(empty); break; case "function": wants(empty); }
if (typeof u === "symbol") { takes(u); }
if (typeof empty === "symbol") { takes(empty); }
if (typeof ssym === "symbol") { takes(ssym); } else { const rest: string = ssym; }
if (typeof u === "Object") { wants(u); }
if (typeof ssym === "Object") { wants(ssym); }
if (typeof obj === "Object") { wants(obj); }
function f<T>(t: T) { if (typeof t === "Object") { wants(t); } }
