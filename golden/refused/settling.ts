export {};
class Then { then() {} }
class Calls { then(done: (value: number) => void) {} }
class Maybe { then?: () => void; }
class Anyhow { then(done?: (value: string) => void) {} }
declare const nested: { then(done: (value: Calls) => void): void };
// ---
async function f() { return new Then(); }
async function f(): Promise<Then> { return new Then(); }
async function f(): Promise<Then | undefined> { return undefined; }
const f = async () => new Then();
const f = async (): Promise<number> => new Then();
const f = { async m() { return new Then(); } };
async function f() { await new Then(); }
async function f() { const x: string = await new Then(); }
async function f() { const x: string = await new Calls(); }
async function f() { const x: number = await new Anyhow(); }
async function f() { const x: boolean = await nested; }
async function f() { return new Calls(); } const x: Promise<string> = f();
async function f(): Promise<string> { return new Calls(); }
async function f(maybe: Maybe) { await maybe; }
async function f(both: Then | number) { await both; }
if (new Calls()) {}
