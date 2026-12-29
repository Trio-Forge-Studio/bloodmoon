// What a comparison finds in a type that does not list it itself: from `Function`, a base class or
// interface, a base that is no plain reference, an alias with arguments, `this`, and what is
// optional, readonly or protected among these.
interface Caller { (): void }
interface Tagged { (): void; tag: string }
interface Maker { new (): object }
interface CallerToo extends Caller { extra: number }
declare const caller: Caller;
declare const callerToo: CallerToo;
class Animal { name = ""; protected age = 1; private secret = 2; readonly kind: string = ""; note?: string }
class Dog extends Animal { bark = true }
class Puppy extends Dog {}
class Holder<T> { constructor(public value: T) {} get(): T { return this.value } same(): this { return this } }
class Words extends Holder<string> {}
class Stranger { name = ""; protected age = 1 }
interface Named { name: string; note?: string; readonly fixed: number }
interface Person extends Named { job: string }
interface Worker extends Person {}
type Box<T> = { value: T; many: T[] };
interface NumberBox extends Box<number> {}
interface Counted extends Record<"a" | "b", number> {}
interface Loose extends Partial<Named> {}
interface Fixed extends Readonly<Box<string>> {}
interface Joined extends Pick<Named, "name">, Box<boolean> {}
type Both = { left: number } & { right: string };
interface FromBoth extends Both {}
interface Numbers extends Array<number> {}
interface Chain { next: this; go(): this; size: number }
interface LongChain extends Chain { more: string }
declare const dog: Dog; declare const puppy: Puppy; declare const words: Words; declare const worker: Worker;
declare const numberBox: NumberBox; declare const counted: Counted; declare const loose: Loose; declare const fixed: Fixed;
declare const joined: Joined; declare const fromBoth: FromBoth; declare const numbers: Numbers; declare const longChain: LongChain;
// ---
declare const v: Tagged | {}; if (typeof v === "function") { const n: number = v; }
declare const v: Maker | {}; if (typeof v === "function") { const n: number = v; }
declare const v: CallerToo | {}; if (typeof v === "function") { const n: number = v; }
declare const f: Function; const all = [caller, f]; const n: number = all;
declare const f: Function; const all = [callerToo, f]; const n: number = all;
const f: Function = callerToo;
const n: { prototype: never; other: string } = caller;
const n: { prototype: string } = callerToo;
const n: { name: string; bark: boolean } = puppy;
const n: { name: number } = puppy;
const n: { name: string; wings: number } = puppy; // differs: as TypeScript 7.1 judges it
const n: { age: number } = puppy;
const n: { secret: number } = puppy;
const n: { note: string } = puppy;
const n: { note?: number } = puppy;
const n: { kind: string } = puppy;
const n: Stranger = puppy;
const n: Animal = puppy;
declare const s: Stranger; const n: Animal = s;
const all = [puppy, dog]; const n: number = all;
declare const w: { kind: string; name: string }; const all = [puppy, w]; const n: number = all;
declare const w: { readonly kind: string; name: string }; const all = [puppy, w]; const n: number = all;
const n: { value: string; get(): string } = words;
const n: { value: number } = words;
const n: { get(): number } = words;
const n: { same(): Words } = words;
const n: { same(): { missing: 1 } } = words;
const n: Holder<number> = words;
const n: { name: string; readonly fixed: number } = worker;
const n: { name: number } = worker;
const n: { note: string } = worker;
declare const w: { fixed: number }; const all = [worker, w]; const n: number = all;
const n: { value: number; many: number[] } = numberBox;
const n: { value: string } = numberBox;
const n: { many: string[] } = numberBox;
const n: Box<string> = numberBox;
declare const w: Box<number>; const all = [numberBox, w]; const n: number = all;
const n: { a: number; b: number } = counted;
const n: { a: string } = counted;
const n: { a: number; c: number } = counted; // differs: as TypeScript 7.1 judges it
const n: Record<"b", string> = counted;
const n: { name?: string } = loose;
const n: { name: string } = loose;
const n: { fixed?: string } = loose;
const n: { value: string } = fixed;
const n: { value: number } = fixed;
declare const w: { value: string }; const all = [fixed, w]; const n: number = all;
declare const w: { readonly value: string }; const all = [fixed, w]; const n: number = all;
const n: { name: string; value: boolean } = joined;
const n: { name: string; value: number } = joined;
const n: { left: number; right: string } = fromBoth;
const n: { left: string } = fromBoth;
const n: { right: string; middle: 1 } = fromBoth; // differs: as TypeScript 7.1 judges it
const n: { size(): number } = numbers;
const n: { size(): string } = numbers;
const n: number[] = numbers;
const n: string[] = numbers;
const n: { next: LongChain; go(): LongChain } = longChain;
const n: { next: { more: string } } = longChain;
const n: { next: { more: number } } = longChain;
const n: { go(): { more: number } } = longChain;
declare const w: Chain; const all = [longChain, w]; const n: number = all;
