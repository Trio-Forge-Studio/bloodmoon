// roblox-ts takes a member that was written inside a `let` for that `let` where it is exported whole.
// ---
let o = { b: 1 }; export default o.b;
let o = { b: 1 }; export = o.b;
const o = { b: 1 }; export default o.b;
let o = { b: 1 }; export default o["b"];
let o = { b: 1 }; export default (o.b);
let o = { b: 1 }; export default o.b!;
let o = { b: 1 }; export default o!.b;
let o = { b: 1 }; export default o?.b;
let o: { b: number } = { b: 1 }; export default o.b;
interface I { b: number } let o: I = { b: 1 }; export default o.b;
let o = { b: { c: 1 } }; export default o.b.c;
let o = { b: 1 }; const p = { ...o }; export default p.b;
let o = { b: 1 }; const p: Readonly<typeof o> = o; export default p.b;
let o = { b: 1 }; const p: typeof o & { c: 1 } = { b: 1, c: 1 }; export default p.b;
let o = { b: 1 }; const { b } = o; export default b;
let C = class { static x = 1 }; export default C.x;
class C { static x = 1 } let c = C; export default c.x;
class C { constructor(public x: number) {} } const c = new C(1); export default c.x;
namespace N { export let x = 1; } export default N.x;
namespace N { export const x = 1; } export default N.x;
namespace N { export let x = { y: 1 }; } export default N.x.y;
namespace N { export let x = { y: 1 }; } export = N.x.y;
declare let g: { h: number }; export default g.h;
enum E { A } export default E.A;
