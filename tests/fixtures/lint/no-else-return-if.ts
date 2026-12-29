// rules: no-else-return [{ "allowElseIf": false }]
declare const a: boolean;
declare const b: boolean;
declare function use(...args: Array<unknown>): number;

export function f1(): number { if (a) { return 1; } else { return 2; } }
export function f2(): number { if (a) return 1; else return 2; }
export function f3(): number { if (a) return 1; else if (b) return 2; else return 3; }
export function f4(): number { if (a) { return 1; } else if (b) { return 2; } else { use(1); } return 3; }
export function f5(): number { if (a) { return 1; } else if (b) { use(1); } else { return 2; } return 3; }
export function f6(): number { if (a) { return 1; } else if (b) { return 2; } return 3; }
export function f7(): number { if (a) { if (b) { return 1; } else { return 2; } } else { return 3; } }
export function f8(): number { if (a) { use(1); return 1; } else { const x = 1; return x; } }
export function f9(): number { const x = 2; if (a) { return x; } else { const x = 1; return x; } }
export function f10(x: number): number { if (a) { return x; } else { const x = 1; return x; } }
export function f11(): number { if (a) { return 1; } else { const x = 1; use(x); } const y = 1; return y; }
export function f12(): number {
	if (a) {
		return 1;
	} else {
		// why
		return 2;
	}
}
export function f13(): number { if (a) return 1
	else return 2 }
export function f14(): number { if (a) return 1
	else [1].size()
	return 1; }
export function f15(): number { if (a) { return 1 } else { use(1) } return 3; }
export function f16(): number { if (a) { return 1 } else { use(1) }
	return 3; }
export function f17(): number { if (a) { return 1 } else { use(1) }
	[1].size(); return 1; }
export function f18(): number { while (a) if (b) return 1; else return 2; return 3; }
export function f19(): number { switch (use(1)) { case 1: if (b) return 1; else return 2; } return 3; }
export function f20(): number { if (a) throw "x"; else return 2; }
export function f21(): number { if (a) { return 1; } else {} return 2; }
export function f22(): number { if (a) { return 1; } else { const y = 1; use(y); } { const y = 2; return y; } }
export function f23(y: number): number { { if (a) { return 1; } else { const y = 1; use(y); } return y; } }
export function f24(): number { if (a) { return 1; } else { function g(): number { return 1; } return g(); } }
