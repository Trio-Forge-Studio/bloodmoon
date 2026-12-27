// A function gets a property by its own name only, not by that of the namespace it is in, unless a function has that name too.
// ---
namespace N { export function g() {} g.x = 1; } const n: 9 = N.g.x;
namespace N { export function g() {} } namespace N { g.x = 1; } const n: 9 = N.g.x;
namespace N { export function g() {} } N.g.x = 1;
function f() {} namespace f { export function g() {} } f.g.x = 1; const n: 9 = f.g.x;
const f = () => {}; f.g = () => {}; f.g.x = 1;
namespace N { export const g = () => 1; } N.g.x = 1; N["g"].y = 2;
const key = "x"; namespace N { export function g() {} } N.g[key] = 1;
namespace N { export function g() {} } namespace N { { g.x = 1; } } const n: 9 = N.g.x;
namespace N { export const g = () => 1; } namespace N { g.x = 1; } const n: 9 = N.g.x;
namespace N { function g() {} g(); } namespace N { export function h() {} h.x = 1; } namespace N { h.y = 2; } const n: 9 = N.h;
