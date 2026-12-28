// A conditional type on a function whose return type nobody wrote, inside a generic one: it waits for the type
// parameter that the body names, and is told once that is filled in. `+` shows which branch it took.
function plain<T>(y: T, made: unknown) {
	const get = () => y;
	return made as typeof get extends () => string ? string : number;
}

export function joined(text: string) {
	const made = plain(text, text);
	return made + made;
}

export function added(count: number) {
	const made = plain(count, count);
	return made + made;
}

function wrapped<T>(y: T, made: unknown) {
	const get = () => y;
	return made as [typeof get] extends [() => string] ? string : number;
}

export function joinedWrapped(text: string) {
	const made = wrapped(text, text);
	return made + made;
}

class Holder<T> {
	constructor(private y: T) {}

	made(given: unknown) {
		const get = () => this.y;
		return given as typeof get extends () => string ? string : number;
	}
}

export function joinedInMethod(text: string) {
	const made = new Holder(text).made(text);
	return made + made;
}

export function addedInMethod(count: number) {
	const made = new Holder(count).made(count);
	return made + made;
}

function listed<T>(y: T, made: unknown) {
	function list() {
		return [{ y }];
	}
	return made as typeof list extends () => { y: string }[] ? string : number;
}

export function joinedListed(text: string) {
	const made = listed(text, text);
	return made + made;
}

function second<S, T>(x: S, y: T, made: unknown) {
	const get = (given: S) => (given === x ? y : undefined);
	return made as typeof get extends (given: S) => string | undefined ? string : number;
}

export function joinedSecond(text: string) {
	const made = second(5, text, text);
	return made + made;
}

export function addedSecond(text: string, count: number) {
	const made = second(text, count, count);
	return made + made;
}

function through<U>(u: U, made: unknown) {
	const get = (<T>(y: T) => () => y)(u);
	return made as typeof get extends () => string ? string : number;
}

export function joinedThrough(text: string) {
	const made = through(text, text);
	return made + made;
}

export function picked<T extends string>(y: T) {
	const get = () => y;
	const some = get as unknown as Extract<typeof get, () => string>;
	return some();
}

function kept<T>(y: T) {
	const get = () => y;
	const held: ReturnType<typeof get> = get();
	return held;
}

export function joinedKept(text: string) {
	const made = kept(text);
	return made + made;
}

class Member<T> {
	constructor(private y: T) {}

	get() {
		return this.y;
	}

	made(given: unknown) {
		return given as Member<T>["get"] extends () => string ? string : number;
	}
}

export function joinedByMember(text: string) {
	const made = new Member(text).made(text);
	return made + made;
}

export function addedByMember(count: number) {
	const made = new Member(count).made(count);
	return made + made;
}

function inObject<T>(y: T, made: unknown) {
	const held = {
		get() {
			return y;
		},
	};
	return made as typeof held extends { get(): string } ? string : number;
}

export function joinedInObject(text: string) {
	const made = inObject(text, text);
	return made + made;
}

function inClass<T>(y: T, made: unknown) {
	class Made {
		held = y;
	}
	return [new Made(), made as typeof Made extends new () => { held: string } ? string : number] as const;
}

export function joinedInClass(text: string) {
	const [, made] = inClass(text, text);
	return made + made;
}

export function addedInClass(count: number) {
	const [, made] = inClass(count, count);
	return made + made;
}

function bare(text: string, made: unknown) {
	const get = () => text;
	return made as typeof get extends () => string ? string : number;
}

export function joinedBare(text: string) {
	const made = bare(text, text);
	return made + made;
}
