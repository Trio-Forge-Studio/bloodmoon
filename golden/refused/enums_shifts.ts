// Shifts by 32 bits or more: TypeScript refuses them as the value of a member of an enum.
const width = 40;
// ---
enum E { a = 1 << 32 }
enum E { a = 1 << 31, b = 1 << -31, c = 1 >> 0 }
enum E { a = 1 << 33, b = 8 >> 34, c = 8 >>> 100 }
enum E { a = 1 << -32, b = 1 << -33 }
enum E { a = (1 << 32) }
enum E { a = ((1 << /* << */ (32))) }
enum E { a = (1 << 32) | 1 }
enum E { a = -(1 << 32) }
enum E { a = 1 << 32 << 33 }
enum E { a = 40, b = 1 << a, c = 1 << E.a }
enum E { a = 1 << width }
enum E { a = 1 << 32.5, b = 1 << (16 + 16) }
enum E { a = (2 + 2) << 32 }
const enum E { a = 1 << 32 } print(E.a);
enum E { a = "x".size(), b = a << 32 }
enum E { a = 1 << "32".size() }
enum E { a = "x" << 32 }
enum E { a = 1 << (1 / 0) }
declare enum E { a = 1 << 32 }
const n = 1 << 32; print(n);
let n = 1; n <<= 32; print(n);
enum E { a = 1⏎	<< 64 }
