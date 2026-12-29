declare const o: any;
// ---
class J1 { static { let await = 1; } }
class J1 { static { await; } }
class J1 { static { function await() {} } }
class J1 { static { class await {} } }
class J1 { static { print(await); } }
class J1 { static { const { await } = o; } }
class J1 { static { const { a: await } = o; } }
class J1 { static { const f = (await: number) => 1; } }
class J1 { static { const f = await => 1; } }
class J1 { static { function f(await: number) { return await; } } }
class J1 { static { function f() { let await = 1; return await; } } }
class J1 { static { const x = { await: 1 }; x.await; const y = { await }; } }
class J1 { static { await(1); await [1]; await + 1; } }
class J1 { static { class K { x = await; await() {} } } }
async function f() { let await = 1; }
async function f() { const g = (await: number) => 1; }
async function f() { const { await } = o; for (const await of [1]) {} }
async function f() { function await() {} class await {} }
async function f(await: number) {}
async function f() { const g = async (await: number) => 1; try {} catch (await) {} }
const await = 1;
function await() {} class C { await = 1; m() { return this.await; } }
function g() { const await = 1; return await; }
const { let: l1, static } = o; const { yield } = o; const { await } = o;
