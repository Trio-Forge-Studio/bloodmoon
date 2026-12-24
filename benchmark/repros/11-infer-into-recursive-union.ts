// A type argument inferred from the type its result is wanted as, when that type is a recursive
// union. Bloodmoon 7b315d8 overflows its stack (SIGSEGV); stock roblox-ts compiles it. React's
// `ReactNode` is such a type, so `{list.map(x => <frame />)}` as a JSX child crashes the same way.
type Node = string | ReadonlyArray<Node>;
declare function make<T>(value: T): T[];
export const n: Node = make("a");
