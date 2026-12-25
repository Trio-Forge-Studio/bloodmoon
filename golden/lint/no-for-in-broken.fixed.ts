// rules: roblox-ts/no-for-in
// fixes differ: the plugin's take a parenthesis and comments away, and leave a list where one value goes
declare const o: { a: number };
let key: string;
for ((key of o)) print(key);
for (const k of o as object) print(k);
for (const k of key, o) print(k);
