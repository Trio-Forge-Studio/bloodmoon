// Literals that `as const` keeps, which TypeScript writes its own way.
export const single = 'a' as const;
export const quote = 'é"\'' as const;
export const wide = "🎈 \n\x41é" as const;
export const code = "a\u0062c" as const;
export const hex = 0x10 as const;
export const below = -0x10 as const;
export const bits = +0b11 as const;
export const apart = 1_000 as const;
export const power = 1e3 as const;
export const half = .5 as const;
export const filled = (z = 'é' as const, n = 0x1f as const) => z;
export const held = { a: 'x' as const, b: "é" as const, c: 0x10 as const };
export function given() { return 'é' as const; }
export class Holder {
	readonly a = 'b' as const;
	b = 'c' as const;
	c = 0xff as const;
}
