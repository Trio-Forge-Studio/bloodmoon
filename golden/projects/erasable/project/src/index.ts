declare enum Told { A }
declare namespace Known { const n: number; }
declare global { interface Everywhere { a: number } }
namespace Shapes { export interface Shape { size: number } export type Of = Shape[]; }
export type Uses = Told | typeof Known.n | Everywhere | Shapes.Of;
export abstract class Plain<T> {
	private readonly made: number;
	declare told: string;
	constructor(protected_: number, own?: T) { this.made = protected_; }
	abstract size(): number;
	twice(this: this) { return this.made * 2; }
}
export const same = (n: unknown) => (n as number)! satisfies number;
