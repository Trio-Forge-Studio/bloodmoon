declare const flag: boolean;
declare function anything(...args: any[]): any;
declare function forClass(target: object): void;
declare function forField(target: object, key: string): void;
declare function forParam(target: object, key: string | undefined, at: number): void;
declare function forMethod(target: object, key: string, descriptor: object): void;
declare function forTyped(target: object, key: string, descriptor: TypedPropertyDescriptor<(this: Known) => void>): void;
declare function forKnown(target: typeof Known): void;
declare function wide(target: object, key?: string, at?: number): void;
declare function none(): void;
declare function make(): (target: object) => void;
declare function toNumber(target: object, key?: string): number;
declare function toClass<T>(target: T): T;
declare function toSelf<T extends object>(target: T): T | undefined;
declare function named(target: object, key: "run"): void;
declare function over(target: object): void;
declare function over(target: object, key: string): void;
declare function keep<T>(target: object, key: string, held: TypedPropertyDescriptor<T>): TypedPropertyDescriptor<T>;
declare class Known {
	x: number;
}
// ---
@forClass class A1 {}
@forField class A2 {} // differs: the message or its place
@forParam class A3 {} // differs: the message or its place
@forKnown class A4 {} // wording: the message
@forKnown class A5 { static x = 1; } // wording: the message
@wide class A6 {}
@none class A7 {} // differs: the message or its place
@make class A8 {} // differs: the message or its place
@make() class A9 {}
@toNumber class A10 {}
@toClass class A11 {}
@toSelf class A12 {}
@flag class A13 {} // wording: the message
@missing class A14 {}
@over class A15 {}
@anything class A16 {}
class B1 { @forField x = 1; }
class B2 { @forClass x = 1; } // wording: the message
class B3 { @forParam x = 1; } // differs: the message or its place
class B4 { @named run = 1; }
class B5 { @named walk = 1; } // wording: the message
class B6 { @toNumber x = 1; }
class B7 { @wide x = 1; }
class B8 { @make x = 1; } // differs: the message or its place
class B9 { @over x = 1; }
class B10 { @forField static x = 1; }
class C1 { @forField x() {} }
class C2 { @forMethod x() {} }
class C3 { @forClass x() {} } // wording: the message
class C4 { @forParam x() {} } // wording: the message
class C5 { @named run() {} }
class C6 { @named walk() {} } // wording: the message
class C7 { @toNumber x() {} }
class C8 { @keep x() {} }
class C9 { @none x() {} } // differs: the message or its place
class C10 { @forField x(): void; x(a?: number) {} } // differs: the message or its place
class C11 { x(): void; @forField x(a?: number) {} }
abstract class C12 { @forField abstract x(): void; } // differs: the message or its place
abstract class C13 { @forField abstract x: number; }
class D1 { x(@forParam a: number) {} }
class D2 { x(@forField a: number) {} } // wording: the message
class D3 { x(@forClass a: number) {} } // wording: the message
class D4 { x(@forMethod a: number) {} } // wording: the message
class D5 { constructor(@forParam a: number) {} }
class D6 { constructor(@forField a: number) {} } // wording: the message
class D7 { constructor(@forMethod a: number) {} } // wording: the message
class D8 { x(@toNumber a: number) {} } // differs: the message or its place
class D9 { x(@wide a: number) {} }
class D10 { constructor(@anything private a: number) {} }
class D12 { constructor(@forParam a: number); constructor(a?: number) {} } // differs: the message or its place
const E1 = @forClass class {}; // differs: the message or its place
const E2 = class { @forField x = 1; }; // differs: the message or its place
const E3 = class { x(@forParam a: number) {} }; // differs: the message or its place
function E4(@forParam a: number) {} // differs: the message or its place
const E5 = { x(@forParam a: number) {} }; // differs: the message or its place
const E7 = class { @forField x() {} }; // differs: the message or its place
