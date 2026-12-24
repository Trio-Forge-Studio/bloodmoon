declare const n: number;
declare const s: string;
declare const b: boolean;
declare const maybe: number | undefined;
declare const text: string | undefined;
declare const part: Part | undefined;
declare const mixed: (string | number) & (boolean | string);
declare const zero: 0;
declare const one: 1;
declare const empty: "";
declare const word: "word";
declare const loose: unknown;
declare const anything: any;
declare const obj: {};
declare const list: Array<number>;
declare const tpl: `id-${string}`;

export function conditions() {
	if (n) {
	}
	if (s) {
	}
	if (b) {
	}
	if (maybe) {
	}
	if (text) {
	}
	if (part) {
	}
	if (mixed) {
	}
	if (zero) {
	}
	if (one) {
	}
	if (empty) {
	}
	if (word) {
	}
	if (loose) {
	}
	if (anything) {
	}
	if (obj) {
	}
	if (tpl) {
	}
	if (list.size()) {
	}
	if ((n)) {
	}
}

export function operators() {
	const x = !n;
	const y = !!s;
	const z = n && s;
	const w = s || n;
	const v = maybe ?? 0;
	if (maybe ?? n) {
	}
	if (n && s) {
	}
	if (!n && !s) {
	}
	const u = n ? 1 : 2;
	const t = b ? n : s;
	return [x, y, z, w, v, u, t];
}

export function loops() {
	while (n) {
		break;
	}
	do {
		break;
	} while (s);
	for (let i = 0; i; i++) {
		break;
	}
	for (;;) {
		break;
	}
	for (let i = 0; i < 10; i++) {}
}

export function generic<T>(a: T, c: T extends string ? T : never) {
	if (a) {
	}
	if (c) {
	}
}

export function bounded<T extends string | undefined, U extends Instance>(a: T, c: U) {
	if (a) {
	}
	if (c) {
	}
}

export function narrowed(value: number | string | undefined) {
	if (typeof value === "string") {
		if (value) {
		}
	}
	if (value !== undefined) {
		if (value) {
		}
	}
	if (value === undefined) {
		if (!value) {
		}
	}
}

enum Color {
	Red,
	Green,
}
enum Name {
	A = "a",
	B = "",
}
declare const color: Color;
declare const named: Name;

export function enums() {
	if (color) {
	}
	if (Color.Green) {
	}
	if (named) {
	}
	if (Name.A) {
	}
}
