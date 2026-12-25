// rules: no-unsafe-finally
declare const a: boolean;
declare function use(...args: Array<unknown>): number;

export function all(): number {
	try { return 1; } finally { return 2; }
	try { return 1; } finally { throw "x"; }
	try { return 1; } finally { if (a) { return 2; } }
	try { return 1; } finally { use(() => { return 2; }); }
	try { return 1; } finally { use(function () { throw 2; }); }
	try { return 1; } finally { use(class { public f(): number { return 1; } }); }
	try { return 1; } catch (e) { return 2; }
	while (a) {
		try { use(1); } finally { break; }
		try { use(1); } finally { continue; }
		try { use(1); } finally { while (a) { break; } }
		try { use(1); } finally { while (a) { continue; } }
		try { use(1); } finally { while (a) { return 1; } }
		try { use(1); } finally { switch (use(1)) { case 1: break; case 2: continue; default: return 1; } }
		try { use(1); } finally { for (;;) break; do { continue; } while (a); for (const x of [1]) { use(x); break; } }
	}
	try { use(1); } finally { try { return 1; } finally { use(1); } }
	try { use(1); } finally { try { use(1); } finally { return 1; } }
	return 3;
}
