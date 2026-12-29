// Classes whose name is still missing, in a block and in other places that are not the module itself.
export {};
// ---
{ class { a(): this } }
{ class { a(): this { return this } } }
{ class { a!: string } class { b!: this } }
if (1 > 0) class { x!: this } // differs: as TypeScript 7.1 judges it
class A { m(): this { class { x!: this } return this } }
function f() { class extends f {} }
{ class { a!: this; b(): string { return this } c(): this { return new Map() } } }
class { b(): string { return this } }
namespace N { class { b(): string { return this } } }
{ class { a = 1; m() { return this.b } static s = this.t } }
{ class<T> { a?: T; m(): this { class { q!: T; z!: this } return this } } }
