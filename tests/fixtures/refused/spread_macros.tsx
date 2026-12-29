declare const React: { createElement: (tag: unknown, props?: object, ...children: Array<unknown>) => undefined; Fragment: string };
declare function Full(props: object): undefined;
interface Options { score: number }
declare const cond: boolean;
declare const map: Map<string, number>;
declare const either: Options | Map<string, number>;
declare const three: Set<string> | Options | Map<string, number>;
declare const turned: Map<string, number> | Set<string> | Options;
declare const branded: { kind: "scores" } & Map<string, number>;
declare const inside: Options | ({ kind: "scores" } & string[]);
declare const place: Vector3 | Map<string, number>;
interface Scores extends Map<string, number> { kind: "scores" }
interface Best extends Scores { best: number }
declare const best: Best;
declare const listed: Options | Best;
declare function several(): LuaTuple<number[]>;
declare function two(): LuaTuple<[number, string]>;
// ---
const x = { ...either };
const x = { a: 1, ...either };
const x = { ...three };
const x = { ...turned };
const x = { ...inside }; // missed: the entries of a list, a map or a set would become fields of the object
const x = { ...branded }; // missed: the entries of a list, a map or a set would become fields of the object
const x = { ...(cond ? map : undefined) };
const x = { ...(cond && map) };
const x = { ...(cond ? map : { score: 1 }) };
const x = { ...(cond ? [1, 2] : {}) };
function f<T extends Map<string, number>>(value: T) { return { ...value }; } // missed: the entries of a list, a map or a set would become fields of the object
function f<T extends Options | ReadonlySet<string>>(value: T) { return { ...value }; } // missed: the entries of a list, a map or a set would become fields of the object
function f<T>(value: T | string[]) { return { ...value }; } // missed: the entries of a list, a map or a set would become fields of the object
const e = <Full {...either} />;
const e = <Full score={1} {...branded} />; // missed: the entries of a list, a map or a set would become fields of the object
function f<T extends Options | Map<string, number>>(value: T) { return <Full {...value} />; }
const x = { ...place };
const x = { ...best }; // missed: the entries of a list, a map or a set would become fields of the object
const x = { ...listed }; // missed: the entries of a list, a map or a set would become fields of the object
function f<T extends Best>(value: T | undefined) { return { ...value }; } // missed: the entries of a list, a map or a set would become fields of the object
class Board { size() { return 0; } } interface Board extends ReadonlySet<string> {} const x = { ...new Board() };
function f<T extends Best>(value: T & { more: number }) { return { ...value }; } // missed: the entries of a list, a map or a set would become fields of the object
const x = { ...several() };
const x = { ...two() };
