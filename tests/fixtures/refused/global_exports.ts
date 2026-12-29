// Exports of global names from a declared namespace, and `global { ... }` that is not declared.
export {};
// ---
declare global { export { globalThis as global } }
export { globalThis };
export { globalThis as g };
declare namespace N { export { globalThis } }
declare namespace N { export { print } }
declare namespace N { export { undefined } }
declare namespace N { const x: number; export { x, x as y } } print(N.y);
declare namespace N { export { Part } }
declare namespace N { export { nothing } }
const own = 1; declare namespace N { export { own } }
declare global { var held: number; export { held } }
declare global { var held: number; export { held as other } }
declare global { export { print as p } }
declare global { export { Part as P } }
declare global { export { undefined as u } }
export { print }; export { Part }; export type { Instance };
namespace A { global { interface X { a: 1 } } }
global { interface X { a: 1 } }
declare namespace A { global { interface X { a: 1 } } }
namespace A { declare global { interface X { a: 1 } } }
const global = 1; print(global); { global; }
declare global { global { interface X { a: 1 } } }
class C { global; x = 1; }
declare const { a, b: [c] }: { a: 1; b: [2] }; declare namespace N { export { a, c } }
declare namespace N { export { Array, Promise as P, Vector3, type Instance } }
declare namespace N { namespace print { const x: 1; } export { print } }
