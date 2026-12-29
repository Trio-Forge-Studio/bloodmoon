// `await` as a name, and decorators where none stand.
declare const d: (target: unknown) => void;
export {};
// ---
async function f() { const await = 1; }
async function f() { let [await] = [1]; }
async function f() { const { ...await } = { a: 1 }; }
async function f(await: number) {}
async function f() { function await() {} }
async function f() { class await {} }
async function f() { const g = function await() {}; return g; }
async function f() { const g = (await: number) => 1; return g; }
async function f() { await; }
async function f() { return await; }
async function f() { interface await {} }
async function f() { enum await {} }
async function await() {}
const f = async function await() {};
const await = 1;
function f() { const await = 1; return await; }
class C { static { const await = 1; } }
class C { static { function await() {} } }
class C { static { await; } }
class C { static { await 1; } }
class C { static { print(await); } }
const e = @d class {};
const e = @d;
const e = @d 1;
const e = @d class C {};
print(@d class {});
