// rules: @typescript-eslint/no-misused-new
interface One { new (): One; name: string }
interface Two<T> { new (value: T): Two<T>; new (): (Two<T>), new (): Two<T>[]; new (): One; new () }
interface Three { constructor(): Three; constructor: number; "constructor"(): void; ["constructor"](): void }
type Four = { new (): Four; constructor(): void; get constructor(): number };
declare class Five { new(): Five; static new(): Five; new(a: number): One; "new"(): Five; other(): Five; constructor(a: number); }
declare class Six<T> { public new(): Six<T>; private new(): (Six<T>); get new(): Six<T> }
abstract class Seven { abstract new(): Seven; new(): Seven { return this; } }
class Eight { new(): Eight; new(a?: number): Eight { return this; } }
const Nine = class Ten { new(): Ten; new(): Ten { return this; } };
const Eleven = class { new(): number; new(): number { return 1; } };
export type All = [One, Two<1>, Three, Four, Five, Six<1>, Seven, Eight, typeof Nine, typeof Eleven];
