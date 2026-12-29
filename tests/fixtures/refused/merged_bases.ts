// What an interface of the name of a class adds to it, and what is refused for being merged.
// ---
abstract class Base { abstract bar: number; }⏎interface Bars { bar: number; }⏎class Made extends Base {}⏎interface Made extends Bars {}⏎new Made().bar.missing;
abstract class Base { abstract bar: number; }⏎interface Bars { bar: string; }⏎class Made extends Base {}⏎interface Made extends Bars {}
abstract class Base { abstract bar: number; abstract foo: number; }⏎interface Bars { bar: number; }⏎class Made extends Base {}⏎interface Made extends Bars {}
abstract class Base { abstract bar: number; }⏎class Made extends Base {}⏎interface Made { bar: number; }
abstract class Base { abstract bar(): number; }⏎interface Bars extends More {}⏎interface More { bar(): number; }⏎class Made extends Base {}⏎interface Other {}⏎interface Made extends Bars, Other {}⏎new Made().bar().missing;
interface Bars { bar: number; }⏎class Made { bar = "a"; }⏎interface Made extends Bars {}
class Base { bar = 1; }⏎class Made extends Base {}⏎interface Made { bar: string; }
interface One { a: number; }⏎interface Two { a: string; }⏎class Made {}⏎interface Made extends One {}⏎interface Made extends Two {}
class Base { private bar = 1; }⏎interface Bars { bar: number; }⏎class Made extends Base {}⏎interface Made extends Bars {}
export enum E { w = 1 }⏎export enum E { x = 2 }⏎export namespace E { export const y = 1; }⏎export namespace E { export const z = 1; }
export namespace E { export const y = 1; }⏎export enum E { w = 1 }⏎export enum E { x = 2 }
namespace A { export class B { foo() {} } }⏎namespace A { export namespace B { export const x = 1; } }⏎let b: A.B;
namespace M { export function f() {} f(); }⏎namespace M { export namespace f { export const hello = 1; } f(); }
namespace M { export namespace N { export const x = 1; } export namespace N { export const y = 1; } }⏎namespace M { export const z = 1; }
namespace M { export namespace N { export const x = 1; } export namespace N { export const y = 1; } }⏎declare namespace M { const z: number; }
class SomeBase {}⏎class Made extends SomeBase<string> { constructor() { super(); } }
namespace O { export namespace N { export const a = 1; } }⏎declare namespace O { namespace N { const b: number; } }⏎print(O.N.a, O.N.b);
namespace A.B { export const a = 1; }⏎declare namespace A.B { const b: number; }⏎print(A.B.a, A.B.b);
declare namespace A.B { const b: number; }⏎namespace A.B { export const a = 1; }⏎print(A.B.a, A.B.b);
namespace A { export namespace B { export const a = 1; } }⏎declare namespace A.B { const b: number; }⏎print(A.B.a, A.B.b);
namespace A.B { export const a = 1; }⏎declare namespace A { namespace B { const b: number; } }⏎print(A.B.a, A.B.b);
declare namespace f { const z: number; }⏎function f() {}⏎namespace f { export type T = 1; }⏎f(); print(f.z);
