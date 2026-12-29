// The name TypeScript 7 sorts a type by is that of its symbol: `default` for what is exported so where it is declared, that of its class
// for `this`, and one behind all others for a class that has none.
export {};
// ---
export default class Alpha { a = 1 } class Zed { q = 1 } declare const v: Zed | Alpha; const n: never = v;
export default class Alpha { a = 1 } class echo { q = 1 } declare const v: echo | Alpha; const n: never = v;
export default interface zulu { a: 1 } interface Zed { q: 1 } interface echo { e: 1 } declare const v: echo | zulu | Zed; const n: never = v;
export default abstract class Alpha { a = 1 } class Zed { q = 1 } declare const v: Zed | Alpha; const n: never = v;
export default class Alpha<T> { a?: T } class Zed { q = 1 } declare const v: Zed | Alpha<string> | Alpha<number>; const n: never = v;
class Mike { a = 1 } export default Mike; class Zed { q = 1 } class echo { e = 1 } declare const v: Zed | echo | Mike; const n: never = v;
class Mike { a = 1 } export { Mike as default }; class Zed { q = 1 } class echo { e = 1 } declare const v: Zed | echo | Mike; const n: never = v;
export default class Alpha { a = 1 } export default interface Alpha { b: 1 } class Zed { q = 1 } declare const v: Zed | Alpha; const n: never = v;
type Alpha = { a: 1 }; export default Alpha; class Zed { q = 1 } class echo { e = 1 } declare const v: Zed | echo | Alpha; const n: never = v;
class Zed { q = 1 } export default class Alpha { a = 1; both(x: Zed | Alpha) { const n: never = x; } }
export default class Alpha { a = 1; both(x: this | Zed) { const n: never = x; } } class Zed { q = 1 }
class Alpha { a = 1; both<T>(x: this | T) { const n: never = x; } }
class Zed { a = 1; both<T>(x: this | T) { const n: never = x; } }
export default class Alpha { a = 1; both<T, e>(x: this | T | e) { const n: never = x; } }
interface Alpha { both<T>(x: this | T): void } declare const v: Alpha["both"]; const n: never = v;
class Zed { a = 1; both = <T, U>(x: this | T | U) => { const n: never = x; } }
const made = class { q = 1 }; class Zed { a = 1 } class echo { e = 1 } declare const v: Zed | echo | InstanceType<typeof made>; const n: never = v;
const made = class { q = 1 }; const more = class { r = 1 }; class Zed { a = 1 } declare const v: InstanceType<typeof more> | Zed | InstanceType<typeof made>; const n: never = v;
const made = class { q = 1 }; declare const v: { z: 1 } | InstanceType<typeof made>; const n: never = v;
const made = { inner: class { q = 1 } }; class zed { a = 1 } declare const v: InstanceType<typeof made.inner> | zed; const n: never = v;
const made = class Told { q = 1 }; class Zed { a = 1 } class Able { e = 1 } declare const v: Zed | Able | InstanceType<typeof made>; const n: never = v;
const made = class { q = 1; both<T>(x: this | T) { const n: never = x; } };
class Zed { a = 1 } class echo { e = 1 } export default class { q = 1; both(x: this | Zed | echo) { const n: never = x; } }
export default function Fun() { return 1; } function other() { return ""; } declare const v: typeof other | typeof Fun; const n: never = v;
export default class Alpha { a = 1 } class Zed { q = 1 } declare const v: typeof Zed | typeof Alpha; const n: never = v;
enum Zed { A, B } enum Able { C, D } export default Zed; declare const v: Zed | Able; const n: never = v;
export default class Alpha { a = 1 } class Zed { q = 1 } type Named = { n: 1 }; declare const v: Named | Zed | Alpha; const n: never = v;
