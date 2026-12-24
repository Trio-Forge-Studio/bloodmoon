namespace Once { export const x = 1; }
namespace Twice { export const x = 1; }
namespace Twice { export const y = 1; }
module Old { export const x = 1; }
export namespace Old { export const y = 1; }
declare namespace Told { export const x: number; }
declare namespace Told { export const y: number; }
// Types alone are fine.
namespace Types { export type A = 1; }
namespace Types { export interface B {} interface C {} type D = 1; }
namespace Types {}
namespace Types { namespace Inner { export const x = 1; } }
namespace Shows { export type A = 1; }
namespace Shows { export namespace Inner { export type A = 1; } }
namespace Lists { type A = 1; export { A }; }
namespace Lists { export type B = 1; }
namespace Marks { export type A = 1;; }
namespace Marks { export type B = 1; }
namespace Declares { export declare type A = 1; }
namespace Declares { declare interface B {} }
namespace Aliases { import A = Types.A; }
namespace Aliases { export type B = 1; }
namespace Half { export type A = 1; }
namespace Half { export const a = 1; }
namespace Half { export type C = 1; }
// With something else of the same name.
const value = 1;
namespace value { export type A = 1; }
type Typed = 1;
namespace Typed { export type A = 1; }
interface Shape {}
namespace Shape { export const a = 1; }
class Class {}
namespace Class { export type A = 1; }
function call() {}
namespace call { export const a = 1; }
function many(a: string): void;
function many(a: number): void;
function many(a: unknown) {}
namespace many {}
enum Enum { A }
namespace Enum { export type B = 1; }
import { a as Taken } from "./a";
namespace Taken { export type A = 1; }
// Dotted names are left alone.
namespace A.B { export const x = 1; }
namespace A.B { export const y = 1; }
namespace A { export const z = 1; }
namespace D { export const z = 1; }
namespace D { export namespace E.F { export const x = 1; } }
namespace Outer {
	namespace Inner { export const x = 1; }
	namespace Inner { export const y = 1; }
	namespace Once { export const x = 1; }
}
namespace X.Y {
	namespace Inner { export const x = 1; }
	namespace Inner { export const y = 1; }
}
declare global {
	namespace Wide { const x: number; }
	namespace Wide { const y: number; }
}
declare global {
	namespace Other { const y: number; }
}
declare module "one" {
	namespace Far { const x: number; }
	namespace Far { const y: number; }
}
declare module "one" {}
namespace global { export const x = 1; }
print(value, call, many);
