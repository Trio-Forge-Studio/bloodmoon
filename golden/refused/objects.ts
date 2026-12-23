declare const list: Array<number>;
declare const map: Map<string, number>;
declare const some: ReadonlySet<string> | undefined;
declare const plain: { a: number };
// ---
{ const x = { ...list }; }
{ const x = { a: 1, ...map }; }
{ const x = { ...some }; }
{ const x = { ...plain }; }
