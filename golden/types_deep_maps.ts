// What a mapped type inside itself came from, however deep: TypeScript works out each part when
// something looks at it.
type Deep<T> = { [K in keyof T]: Deep<T[K]> };
type Part<T> = { [K in keyof T]?: T[K] extends object ? Part<T[K]> : T[K] };
interface Loop {
	next?: Loop;
	kids: Loop[];
	name: { text: string };
}
function same<T>(value: Deep<T>): T {
	return value as unknown as T;
}
function merge<T>(value: T, part: Part<T>): T {
	return part as T;
}
type Held<T> = { value: T };
type Boxes<T> = { [K in keyof T]: Held<T[K]> };
function taken<T>(boxes: Boxes<T>, read: (boxes: Boxes<T>) => unknown): T {
	return read(boxes) as T;
}

const settings = same({ a: { b: { c: { d: { e: { f: { g: { h: { list: ["some"] } } } } } } } } });
const deepest = settings.a.b.c.d.e.f.g.h;
print(deepest.list ? "list" : "none");

const root: Loop = { kids: [], name: { text: "root" } };
root.next = root;
const loop = same(root);
print(loop.next!.next!.next!.next!.next!.next!.next!.next!.name ? "named" : "none");
print(loop.next!.next!.next!.next!.next!.next!.next!.next!.kids.size());

const merged = merge(
	{ a: { b: { c: { d: { e: { f: { g: 1 } } } } } } },
	{ a: { b: { c: { d: { e: { f: { g: 0 } } } } } } },
);
print(merged.a.b.c.d.e.f.g ? "some" : "zero");

const values = taken({ text: { value: "" }, count: { value: 5 }, inner: { value: { value: 1 } } }, boxes => ({
	text: boxes.text.value,
	count: boxes.count.value,
	inner: boxes.inner.value,
}));
print(values.text ? "text" : "empty", values.count + 1, values.inner.value + 1);

interface Slots {
	head?: { value: string };
	tail?: { value: number };
}
function filled<T>(slots: Boxes<T>, read: (slots: Boxes<T>) => unknown): T {
	return read(slots) as T;
}
const slots: Slots = { head: { value: "abc" }, tail: { value: 0 } };
const filling = filled(slots, held => ({ head: held.head?.value, tail: held.tail?.value }));
print(filling.head.size(), filling.tail ? "some" : "zero", filling.tail + 1);
const { head } = filling;
print(head ? head.upper() : "no head");
