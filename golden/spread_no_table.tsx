/** @jsx createElement */
// What is no object has no fields to copy: `{ ...value }` of a number, a boolean or a function gives nothing.
const count = (value: object) => {
	let fields = 0;
	for (const [key] of pairs(value as Record<string, unknown>)) fields++;
	return fields;
};
function createElement(kind: string, props?: object) {
	return count(props ?? {});
}
declare namespace createElement {
	namespace JSX {
		interface IntrinsicElements {
			box: { a?: number };
		}
	}
}

export function known(value: unknown) {
	const first = { ...(value as {}) };
	const later = { a: 1, ...(value as {}) };
	const either = { ...(value || { b: 2 }), c: 3 };
	return [count(first), count(later), count(either)];
}
export function loose(held: { value: any }) {
	return count({ ...held.value, a: 1 });
}
// `object` may also be a function.
export function whole<T extends object>(value: T) {
	return count({ ...value });
}
export function attributes(value: unknown) {
	return [<box {...(value as {})} />, <box a={1} {...(value as {})} />];
}
// These ask what they asked before: what is no table here is false.
export function maybe(value: { x: number } | undefined, on: boolean) {
	return [count({ ...value }), count({ y: 1, ...(on && value) })];
}
