export const n1 = {} as { a: '\0'; b: "\x001"; c: '\x01'; d: 0b11; e: 0o17; f: 1e21; g: 1e-7; h: 10n; i: 0x1Fn; j: -5n; k: 0.10; l: 1_0.5_0; m: 9007199254740993; n: -0x12; o: .5; p: 1_000n };
export const n2 = (a: 'x\x41', b: 0x10 = 0x10): 'é' => 'é';
export function n3(a: 'x\x41', b: 0x10): 'é' { return 'é'; }
export type N4 = { a: 'x\x41', b: 0x10, c: 'é' };
export declare const n5: 'x\x41' | 0x10;
export class N6 { a!: 'x\x41' | 0x10; m() { return {} as { q: 'x\x41' | 0x10 }; } }
export const n7 = {} as { l: '😀'; m: "a\
b"; n: '"'; o: "'"; p: '\x7f'; q: "\x7f"; v: `\n`; w: '\v\b\f'; x: '\u2028\u0085'; y: "${"; z: '`'; k: `x${'a' | "b"}y${0x10}` };
export const n8 = -0x10;
export const n9 = 0x10;
export const n10 = { a: -0x10, b: '\x41' } as const;
export const n11 = '\x00' + "";
export const n12 = '\0';
