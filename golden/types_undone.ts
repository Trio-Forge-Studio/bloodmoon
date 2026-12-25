// What a mapped type is undone to adds no `undefined` to what may be left out.
type Held<T> = { value: T };
type Boxes<T> = { [K in keyof T]: Held<T[K]> };
function taken<T>(boxes: Boxes<T>, read: (boxes: Boxes<T>) => unknown): T {
	return read(boxes) as T;
}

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
