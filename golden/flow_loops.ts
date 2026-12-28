declare function num(): number;
declare function text(): string;
export function a(n: string | number) {
	n = 1;
	while (num() > 2) n = n + 1;
	return n;
}
export function b(s: string | undefined) {
	s = "a";
	for (const x of [1, 2]) {
		print(s.size());
		s = "b";
	}
	return s;
}
export function c(s: string | number | undefined) {
	s = undefined;
	for (let i = 0; i < 3; i++) {
		if (!s) print(1);
		s = 1;
	}
	return s;
}
export function d(s: string | number | undefined) {
	s = 1;
	do {
		const t = s;
		print(t + 1);
		s = num();
	} while (num() > 3);
	return s;
}
export function e(s: string | number | undefined) {
	s = "";
	while (true) {
		if (s) print(s.size());
		if (num() > 3) { s = "x"; continue; }
		s = undefined;
		if (num() > 4) break;
		s = text();
	}
	return s;
}
export function f(s: string | number | undefined) {
	s = 1;
	while (num() > 1) {
		while (num() > 2) s += 1;
		s = s * 2;
	}
	return s;
}
interface Nd { v: number; next?: Nd }
export function g(n: Nd) {
	let at: Nd | undefined = n;
	while (at) { print(at.v); at = at.next; }
	let q: Nd | undefined = n;
	while (q.next) q = q.next;
	return q.v;
}
export function h(s: string | number | undefined) {
	s = 1;
	s++;
	print(s + 1);
	s = "a";
	s += 1;
	print(s.size());
	let u: string | number | undefined = 5;
	u *= 2;
	return u + s;
}
export function i(s: string | undefined, o: { a?: string; b: { c?: number } }) {
	s = "x";
	o.a = "y";
	o.b.c = 1;
	for (const x of [1, 2, 8]) {
		if (x > 1) { switch (x) { case 8: s = undefined; continue; case 9: break; } }
		if (o.a) print(o.a.size());
		(() => { o.b.c = undefined; })();
		if (!s) print(o.b.c);
		s = "k";
		delete o.a;
	}
	return s;
}
export function j(s: string | number | undefined) {
	s = "a";
	for (; s; s = num() > 2 ? undefined : 1) {
		if (num() > 1) { s = undefined; continue; }
		try { s = 1; if (num() > 3) break; } finally { print(s); }
	}
	if (s) print(s);
	let k: string | undefined = "a";
	for (k of ["b", "c"]) print(k.size());
	return k.size();
}

export function w1(s: string | undefined) {
	if (s === undefined) {
		while (num() > 2) {
			if (!s) print(1);
			try { num(); } finally { num(); }
		}
	}
}
export function w2(s: string | undefined) {
	if (s === undefined) {
		while (num() > 2) {
			if (!s) print(1);
			try { num(); } finally { num(); }
			try { num(); } finally { num(); }
		}
	}
}
export function w3(s: string | undefined) {
	if (s === undefined) {
		while (num() > 2) {
			if (!s) print(1);
			try { num(); } catch { num(); } finally { const c = () => { s = undefined; }; c(); }
			try { num(); } finally { num(); }
		}
	}
}
export function w4(s: string | undefined) {
	if (s === undefined) {
		while (num() > 2) {
			if (!s) print(1);
			num();
			const c = () => { s = undefined; }; c();
		}
	}
}
export function w5(s: string | undefined) {
	if (s === undefined) {
		while (num() > 2) {
			if (!s) print(1);
			const c = () => { s = undefined; };
		}
	}
}
export function w6(s: string | undefined) {
	if (s === undefined) {
		while (num() > 2) {
			if (!s) print(1);
			const c = () => { }; c();
		}
	}
}
