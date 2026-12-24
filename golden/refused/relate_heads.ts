// What a comparison reads of what can be called, which has the members of `Function` too.
interface Caller { (): void }
interface Tagged { (): void; tag: string }
interface Maker { new (): object }
declare const caller: Caller;
// ---
declare const v: Tagged | {}; if (typeof v === "function") { const n: number = v; }
declare const v: Maker | {}; if (typeof v === "function") { const n: number = v; }
declare const f: Function; const all = [caller, f]; const n: number = all;
const n: { prototype: never; other: string } = caller;
const n: { prototype: string } = caller;
