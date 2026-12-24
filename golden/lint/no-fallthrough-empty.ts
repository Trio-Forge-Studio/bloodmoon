// rules: no-fallthrough [{ "allowEmptyCase": true }]
declare const n: number;
declare const a: boolean;
declare function use(...args: Array<unknown>): number;
declare function stop(): never;

export function all(): number {
	switch (n) {
		case 1:
		case 2:
			use(1);
		case 3:
			use(2);
			break;
		case 4: {
			use(1);
		}
		case 5: { break; }
		case 6:
			use(1);
			// falls through
		case 7:
			use(1);
			/* fallthrough */
		case 8:
			use(1); // fall through
		case 9: {
			use(1);
			// falls through
		}
		case 10:
			use(1);
			// falls through
			// and more
		case 11:

		case 12:
			// nothing
		case 13:
			if (a) break;
		case 14:
			if (a) { break; } else return 1;
		case 15:
			while (true) { use(1); }
		case 16:
			while (true) { if (a) break; }
		case 17:
			for (;;) { use(1); }
		case 18:
			do { use(1); } while (true);
		case 19:
			do { break; } while (true);
		case 20:
			for (;;) { switch (n) { case 1: break; } }
		case 21:
			switch (n) { case 1: return 1; default: return 2; }
		case 22:
			switch (n) { case 1: return 1; }
		case 23:
			switch (n) { default: return 1; case 1: }
		case 24:
			try { return 1; } catch { use(1); }
		case 25:
			try { return use(1); } catch { use(1); }
		case 26:
			try { use(1); } finally { return 1; }
		case 27:
			try { return 1; } finally { use(1); }
		case 28:
			try { throw "x"; } catch { return 1; }
		case 29:
			stop();
		case 30:
			error("x");
		case 31:
			throw "x";
		case 32:
			return 1;
			use(1);
		case 33:
			if (true) return 1;
		case 34:
			while (a) { continue; }
		case 35:
			for (const x of [1]) { use(x); return 1; }
		case 36:
			{ { return 1; } }
		case 37:
			while (1) { use(1); }
		default:
			use(1);
		case 38:
			use(1);
	}
	for (const x of [1]) {
		switch (x) {
			case 1: continue;
			case 2: use(1);
			default: use(2);
		}
	}
	return 1;
}
