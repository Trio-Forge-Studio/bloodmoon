// rules: roblox-ts/no-for-in
// fixes differ: the plugin's take a parenthesis and comments away, and leave a list where one value goes
declare const o: { a: number };
let key: string;
for ((key) in (o)) print(key);
for (const k /* the key */ in /* the object */ o as object) print(k);
for (const k in key, o) print(k);
