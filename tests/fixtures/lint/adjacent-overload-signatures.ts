// rules: @typescript-eslint/adjacent-overload-signatures
declare function one(a: string): void;
declare function two(): void;
declare function one(a: number): void;
export declare function three(a: string): void;
export declare function one(a: boolean): void;
declare const four: number;
declare function one(a: undefined): void;
declare function one(a: object): void;

export interface Five {
	a(): void; b(): void; a(b: 1): void;
	"c"(): void; "d-e"(): void; c(): void; "d-e"(b: 1): void;
	(): void; new (): Five; (b: 1): void; new (b: 1): Five;
	call(): void; new2(): void; call(b: 1): void; "new"(): void;
	1(): void; f: number; 1(b: 1): void; 1.0(b: 2): void;
	get g(): number; h(): void; set g(b: number);
	["i"](): void; j: 1; i(): void;
	[Symbol.iterator](): never; k: 1; [Symbol.iterator](): never;
	""(): void; l: 1; ""(): void
}
type Six = { a(): void; b: 1; a(b: 1): void };
declare class Seven {
	constructor(a: string);
	a(): void;
	constructor(a: number);
	static a(): void;
	a(b: 1): void;
	b: number;
	static a(b: 1): void;
	get c(): number; d(): void; set c(b: number);
}
abstract class Eight { abstract a(): void; b(): void {} abstract a(b: 1): void; c(): void; c() {} }
declare namespace Nine { function a(): void; type B = 1; function a(b: 1): void; }
declare global { function ten(): void; type Eleven = 1; function ten(b: 1): void }
declare module "twelve" { export function a(): void; export const b: 1; export function a(b: 1): void; export default function (): void; }
export function thirteen() {
	function a(): void;
	function a(b?: 1) {}
	{ function b(): void; function b(c?: 1) {} ; const d = 1; function b(): void; }
	if (one) { const c = { a() {}, b: 1, ["a"]() {} }; }
}

// Together, or others.
export interface Fourteen { a(): void; a(b: 1): void; b: () => void; c(): void; c?(): void }
class Fifteen { a() {} static a() {} b = 1; static { function a() {} const b = 1; } }
export type { Six, Seven, Eight, Nine, Fifteen };
