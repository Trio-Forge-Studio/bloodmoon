export interface Sq { a: 'x' }
export const n1 = {} as { z: { 'é': 1; '\x42-': 3; "a-\n": 4; 0x10: 5; 1.50: 6; 'x"y': 7; "x'y": 8; '\'': 9; 'p': 1; "q": 2; ['r']: 3; ["s"]: 4; ['t-']: 5; 'm-'(a: 'x'): 'y'; readonly 'o-'?: 1; get 'g-'(): 'x'; [3]: 1; [-1]: 1; ['']: 1; 'new'(): 1; "constructor": 2 } };
export const n2 = (a: { 'b-': 1; "c-": 2; 'd': 3 }, ...b: [x: 'y', 'z'?]): { 'e-': 'x' } => undefined!;
export const n3 = { 'k-': 1, "l-": 2, 'm': 3, 0x10: 4, "é": 5, ['o-']: 7 };
export const n4 = {} as import('./strings').Sq;
export const n5 = {} as { a: import('./strings').Sq; b: Sq['a']; c: Array<'x'>; d: 'a' extends 'b' ? 'c' : 'd'; e: { [K in 'p' as 'q']: K }; f: keyof { 'a-': 1 }; g: (v: unknown) => v is 'x'; h: new (a: 'x') => 'y' };
export function n6(a = {} as { 'b-': 'x' }, b = 'x' as 'x' | 'y') { return a; }
export function n7(a: { 'b-': 'x' }): { 'c-': 'x' } { return undefined!; }
export class N8 { a = {} as { 'b-': 'x' }; 'b-': 'x' = 'x'; m(x: { 'b-': 'x' }) { return x; } static 's-' = 1; f = (x: 'x'): 'y' => 'y'; }
export type N9 = { 'b-': 'x'; b: import('./strings').Sq };
export const n10: { 'b-': 'x' } = undefined!;
export const { a: n11 } = {} as { a: 'x' | 'y' };
export const n12 = [{} as { 'b-': 'x' }];
export const n13 = <T extends 'x'>(a: T, b: Record<T, 'y'>) => a;
export const n14 = function (this: { 'b-': 'x' }, a: 'x') { return this; };
