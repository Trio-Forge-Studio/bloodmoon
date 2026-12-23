// A receiver whose type is still open, but can never become `void`.
declare const value: defined;

function kept<T>(this: T extends void ? never : T, count: number) {
	return count + 1;
}

function whole<T>(this: [T] extends [void] ? never : T, count: number) {
	return count + 2;
}

function either<T>(this: T extends string ? { a: 1 } : { b: 2 }, count: number) {
	return count + 3;
}

function member<T extends { at: object }>(this: T["at"], count: number) {
	return count + 4;
}

export { either, kept, member, whole };
