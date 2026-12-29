interface P { a?: number }
// ---
{ const x: P = { a: 1, b: 2 } as { a: number }; print(x); }
{ const x: P = { a: 1, b: 2 }!; print(x); }
{ const x: P = ({ a: 1, b: 2 }); print(x); }
{ const x: P = { a: 1, b: 2 } satisfies { a: number; b: number }; print(x); }
{ const x: P = { a: 1, b: 2 } as never; print(x); }
