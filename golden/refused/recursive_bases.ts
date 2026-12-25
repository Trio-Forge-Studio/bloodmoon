// Interfaces and classes whose bases lead back to them through a type that asks for what they are.
interface Base<T> { (n: number): string; tag: T }
interface Maker<T> { new (n: number): T; tag: string }
// ---
interface Own extends Base<Own extends () => any ? 1 : 2> {}⏎declare const own: Own;⏎const a: number = own(1); const b: number = own.tag;
interface Own extends Base<Own extends (n: number) => string ? 1 : 2> {}⏎declare const own: Own;⏎const a: number = own(1); const b: string = own.tag;
interface Own extends Base<ReturnType<Own>> {}⏎declare const own: Own;⏎const a: number = own(1); const b: number = own.tag;
interface Own extends Base<Parameters<Own>> {}⏎declare const own: Own;⏎const a: number = own(1); const b: number = own.tag;
interface Own extends Base<ReturnType<typeof use>> {}⏎declare const own: Own;⏎function use() { return own(1); }⏎const a: number = own(1);
interface Own extends Base<ReturnType<Next>> {}⏎interface Next extends Own { next: 1 }⏎declare const own: Own; declare const next: Next;⏎const a: number = next(1); const b: number = own(1);
interface Own extends Base<{ [K in keyof Own]: Own[K] }> {}⏎declare const own: Own;⏎const a: number = own(1);
type Ask<T> = T extends (n: number) => infer R ? R : "no";⏎interface Own extends Base<Ask<Own>> {}⏎declare const own: Own;⏎const a: number = own(1); const b: number = own.tag;
type Ask<T> = T extends (n: number) => infer R ? R : "no";⏎interface Own extends Base<Ask<Next>> {}⏎interface Next extends Own { next: 1 }⏎declare const next: Next;⏎const a: number = next(1); const b: number = next.tag;
class Made extends pick(null! as Made) { own = 1 }⏎declare function pick<T>(x: T extends (n: number) => any ? 1 : T): Maker<{ held: 1 }>;⏎new Made("x"); const a: string = new Made(1);
interface Tool extends Made, Base<1> {}⏎class Made extends make(null! as Tool) { own = 1 }⏎declare function make(x: (n: number) => string): Maker<{ held: 1 }>;⏎declare const tool: Tool;⏎const a: number = tool(1); new Made("x");
interface Tool extends Made, Base<1> {}⏎class Made extends make(null! as Tool) { own = 1 }⏎declare function make<T>(x: T | ((n: number) => T)): Maker<{ held: 1 }>;⏎declare const tool: Tool;⏎const a: number = tool(1); new Made("x");
interface Tool extends Base<1>, Kind {}⏎interface Kind extends Base<typeof made> {}⏎declare const tool: Tool;⏎const made = [tool].map((t) => t(1));⏎const a: number = tool(1);
interface Tool extends Base<typeof made> {}⏎declare const tool: Tool;⏎const made = { by: () => tool(1), of: (x = tool(2)) => x };⏎const a: number = tool(1); const b: number = made.by();
interface Tool extends Base<Thing["by"]> {}⏎declare const tool: Tool;⏎class Thing { by = tool(1); }⏎const a: number = tool(1); const b: number = new Thing().by;