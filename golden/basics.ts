export interface Item { name: string; qty: number; tag?: string }
const items: Item[] = [{ name: "a", qty: 2 }, { name: "b", qty: 0 }];
export function total(xs: Item[], scale = 1): number {
	let sum = 0;
	for (const x of xs) {
		if (x.qty) sum += x.qty * scale;
		else if (!x.tag) continue;
	}
	for (let i = 0; i < xs.size(); i++) {
		sum += xs[i].qty;
	}
	return sum;
}
const label = "n=" + total(items) + "!";
const t = `x ${label} y`;
let n = 3;
while (n > 0) { n--; if (n === 1) break; }
const f = (a: number, b?: string) => a + 1;
const g = (s: string) => { return s + "z"; };
items.push({ name: "c", qty: f(1) });
const pick = n > 1 ? "x" : "y";
const q = label !== "" && n;
const u = items[0].tag ?? "none";
do { n += 2; } while (n < 10);
for (let i = 10; i > 0; i -= 3) { print(i, pick, q, u, t, g(t)); }
export const bag = { items, n, "a b": 1, inc: (v: number) => v + 1 };
print(bag.inc(2), -n, !n, (n + 1) * 2, n % 2, 2 ** 3);
