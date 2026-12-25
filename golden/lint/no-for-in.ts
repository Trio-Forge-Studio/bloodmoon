const o = { a: 1, b: 2 };
for (const k in o) print(k);
for (let k in o) {
	for (const inner in { [k]: 1 }) {
		print(inner);
	}
}
let key: string;
for (key in o) print(key);
for (const k
	in
	o) {
}
const box = { key: "" };
for (box.key in o) print(box.key);
for (box["key"] in o!) print(box.key);
name: for (const k in o) {
	if (k === "a") continue name;
}
// These are something else.
for (const [k] of pairs(o)) print(k);
for (let i = 0; i < 2; i++) print(i);
for (let has = ("a" in o); has; has = false) print(has);
if ("a" in o) print("a");
export type Mapped = { [K in "a" | "b"]: K };
