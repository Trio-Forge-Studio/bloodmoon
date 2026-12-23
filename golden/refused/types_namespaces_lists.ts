// What a list in a declared namespace exports, and what it hides.
// ---
declare namespace A { const hidden: number; export { hidden as shown }; } print(A.hidden); // differs: the message or its place
declare namespace B { type T = string; export { T as U }; } const b: B.T = "x"; // differs: the message or its place
declare namespace C { const c: number; export { gone }; }
declare namespace D { const d: number; export { d as shown }; const bad: typeof shown; }
namespace E { const x = 1; export { x }; }
declare namespace F { const f: number; export {}; } print(F.f); // differs: the message or its place
declare namespace G { const g: number; export { g }; } print(G.g);
