// What a pattern takes from a variable is known to be what the variable's property is there.
interface Item {
	name?: string;
	kind: "x" | "y";
	inner?: { p?: number; q: string | number };
	list: (number | undefined)[];
	pair: [string | undefined, number?];
}
type Tagged = { t: 1; v?: string } | { t: 2; v: number };

function fromParameter(item: Item) {
	if (!item.name) return 0;
	const { name, ...rest } = item;
	print(rest.kind);
	return name.size();
}

function nested(item: Item, holder: { item: Item }) {
	if (item.inner?.p !== undefined) {
		const {
			inner: { p },
		} = item;
		print(p + 1);
	}
	if (holder.item.name !== undefined) {
		const { name: renamed } = holder.item;
		print(renamed.size());
	}
	if (item.inner && typeIs(item.inner.q, "string")) {
		const { q } = item.inner;
		print(q.size());
	}
}

function places(item: Item) {
	if (item.list[0] !== undefined) {
		const [first] = item.list;
		print(first + 1);
	}
	if (item.pair[0] && item.pair[1]) {
		const [text, count] = item.pair;
		print(text.size(), count + 1);
	}
}

function assigned(item: Item) {
	item.name = "abc";
	const { name } = item;
	print(name.size());
	let other: string;
	if (item.kind === "x") {
		const { kind } = item;
		const only: "x" = kind;
		({ name: other } = item);
		print(only, other.size());
	}
}

function tagged(u: Tagged) {
	if (u.t === 1 && u.v) {
		const { v } = u;
		print(v.size());
	}
	if (u.t === 2) {
		const { v } = u;
		if (v) print(v + 1);
	}
}

class Held {
	name?: string;
	read() {
		if (this.name) {
			const { name } = this;
			return name.size();
		}
		return -1;
	}
}

const item: Item = { name: "ab", kind: "x", inner: { p: 1, q: "q" }, list: [4], pair: ["t", 2] };
print(fromParameter(item));
nested(item, { item });
places(item);
assigned(item);
tagged({ t: 1, v: "v" });
tagged({ t: 2, v: 0 });
const held = new Held();
print(held.read());
held.name = "held";
print(held.read());
