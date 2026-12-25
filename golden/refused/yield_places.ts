interface Named { [k: string]: unknown }
// ---
function* f() { const x = { [yield 0]() {} }; }
function* f() { const x = { *[yield 0]() {} }; }
function* f() { const x = { get [yield 0]() { return 0; } }; }
function* f() { const x = { [yield 0]: 0 }; }
function* f() { class C { [yield 0]() {} } }
function* f() { class C { x = yield 0; } }
function* f() { class C { static x = yield 0; } }
function* f() { class C { x: number = yield 0; } }
function* f() { class C { [yield 1] = yield 2; } }
async function* f() { class C { [yield 1] = yield 2; } }
function* f() { const x = { [yield 0]() {} }; } const s: string = f();
function* f() { const x = { [yield* [1]]() {} }; yield "a"; } const s: string = f();
function* f(): Generator<string> { const x = { [yield 0]() {} }; }
function* f() { const x = { m(a = yield 0) {} }; }
