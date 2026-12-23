declare function num(): number;
declare function pair(): LuaTuple<[number, string]>;
export function plain() {
	try { return; } catch { return undefined; }
}
export function value(n: number) {
	try {
		if (n > 1) return n;
		return num();
	} catch (e) {
		return `${e}`;
	} finally {
		print(n);
	}
}
export function both(xs: Array<number>) {
	for (const x of xs) {
		try {
			if (x > 1) return x;
			if (x > 2) break;
			continue;
		} finally {
			print(x);
		}
	}
	return 0;
}
export function deep() {
	while (true) {
		try {
			try {
				if (num() > 1) return 1;
				if (num() > 2) break;
				continue;
			} catch {
				return 2;
			}
		} finally {
			switch (num()) {
				case 1:
					break;
			}
		}
	}
	return 3;
}
export function only(xs: Array<number>) {
	for (const x of xs) {
		try {
			try { if (x > 1) break; } finally { print(1); }
		} catch {
			print(2);
		}
	}
	do {
		try { continue; } catch {}
	} while (num() > 1);
}
