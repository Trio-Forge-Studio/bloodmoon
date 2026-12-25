// What a block of a namespace keeps to itself, beside what another block exports by that name.
// ---
namespace M { export let x = 2; } namespace M { let x = 3; print(x); }
namespace A { export class Point { x = 1; } } namespace A { class Point { y = 1; } export type P = Point; } const p: A.P = { x: 1 };
namespace M { export function foo() {} }⏎namespace M { namespace foo { export const x = 1; } print(foo.x); }⏎namespace M { export namespace foo { export const y = 1; } }⏎M.foo.x;
namespace M { const x = 5; }⏎namespace M { export const c = x; }
namespace M { type x = 5; export type x = 6; }
namespace M { type x = 5; }⏎namespace M { export type x = 6; }⏎namespace M { export type x = 7; type y = x; }
namespace M { export enum E { A } }⏎namespace M { enum E { B } print(E.B, E.A); }
declare namespace M { type x = 5; }⏎declare namespace M { type x = 6; }
