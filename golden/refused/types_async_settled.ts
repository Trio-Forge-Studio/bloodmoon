// What TypeScript names as the promise an async function was meant to return: what its return type settles
// to, and `void` for one that no `await` gets to the end of.
interface Thenable { then(): void }
interface Callback { then(cb: (x: any) => void): void }
interface Self { then(cb: (x: Self) => void): void }
interface Never { then(cb: (x: never) => void): void }
interface Own<T> extends Promise<T> {}
export {};
// ---
async function f(): PromiseLike<void> { }
async function f(): Thenable { }
class C { static async m(): PromiseLike<number> { return 1; } }
async function f(): Promise<number> | undefined { return 1; }
async function f(): Promise<number> | PromiseLike<string> { return 1; }
async function f(): number { }
async function f(): Own<number> { return "a"; }
async function f(): Callback { return 1; }
async function f(): Callback | Thenable | string { return 1; }
async function f(): never { throw 1; }
async function f(): PromiseLike<never> { throw 1; }
async function f(): Never { throw 1; }
async function f(): PromiseLike<PromiseLike<string>> { return "a"; }
async function f(): PromiseLike<string> | undefined { return "a"; }
async function f(): Self { return 1; }
async function f(): Self | string { return "a"; }
async function f(): any { return 1; } async function g(): unknown { return 1; } async function h(): Promise<any> | any { return 1; }
async function f(): { then: undefined } { return { then: undefined }; } async function g(): { then: string } { return { then: "" }; }
async function f(): { then: any } { return { then: 1 }; } async function g(): { then(cb: any): void } { return 1; }
async function f<T>(x: T): T { return x; }
async function f<T extends PromiseLike<string>>(x: T): T { return x; }
async function f<T extends { then(): void }>(x: T): T { return x; }
async function f(): Awaited<string> { return "a"; } async function g<T>(t: T): Awaited<T> { return t; } async function h<T>(t: T): Awaited<T> | string { return t; }
const f = async (): PromiseLike<string> => "a"; class D { async m(): string { return "a"; } }
