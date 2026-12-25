const o = { a: 1, b: 2 };
for (const k of o) print(k);
for (let k of o) {
	for (const inner of { [k]: 1 }) {
		print(inner);
	}
}
let key: string;
for (key of o) print(key);
for (const k of o) {
}
const box = { key: "" };
for (box.key of o) print(box.key);
for (box["key"] of o!) print(box.key);
name: for (const k of o) {
	if (k === "a") continue name;
}
// These are something else.
for (const [k] of pairs(o)) print(k);
for (let i = 0; i < 2; i++) print(i);
for (let has = ("a" in o); has; has = false) print(has);
if ("a" in o) print("a");
export type Mapped = { [K in "a" | "b"]: K };
