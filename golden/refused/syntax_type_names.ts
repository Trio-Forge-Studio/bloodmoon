namespace type { export type A = 1; }
namespace as { export type A = 1; }
interface T { a: number }
// ---
export { type as "a b" };
export { type as as };
export { type as as "a" };
export { type as };
export { type T as "a b" };
export { type T as T2 };
export { type };
export { type, as as "b" };
export { type type };
