interface Named { [name: string]: number }
interface Listed { [n: number]: number }
declare const key: string;
declare const at: number;
declare const plain: { a: number };
declare const maybe: { a: number } | undefined;
declare const wide: { a: number } | string;
declare const text: string;
declare const both: { a: number } | { b: number } | string;
declare const named: Named;
// ---
{ const x: Listed = { 1: 2, [3]: 4 }; }
{ const x: Listed = { 1: "a" }; } // differs: the message or its place
{ const x: Listed = { a: "a" }; }
{ const x: Listed = { [at]: "a" }; } // differs: the message or its place
{ const x: Named = { [key]: 1 }; }
{ const x: Named = { [key]: "a" }; } // differs: the message or its place
{ const x: Named = { 1: "a" }; } // differs: the message or its place
{ const x: number = { [at]: 1 }[at]; }
{ const x: string = { [at]: 1 }[at]; } // differs: the message or its place
{ const x: number = { [key]: 1, b: "" }[key]; } // differs: the message or its place
{ const x: number = { [at]: 1, b: "" }[at]; }
{ const x: number = { [at]: 1, 2: "" }[at]; } // differs: the message or its place
{ const x: number = { ...maybe }.a; } // differs: the message or its place
{ const x: number | undefined = { ...maybe }.a; }
{ const x: number = { a: 1, ...maybe }.a; }
{ const x: number = { a: "", ...maybe }.a; } // differs: the message or its place
{ const x = { a: 1, ...plain }; }
{ const x = { ...wide }; } // differs: the message or its place
{ const x = { ...text }; } // differs: the message or its place
{ const x = { ...both }; } // differs: the message or its place
{ const x = { ...undefined }; } // differs: the message or its place
{ const x = { ...1 }; } // differs: the message or its place
{ const x = { ...true }; } // differs: the message or its place
{ const x: number = { ...named }[key]; }
{ const x: number = { ...named, a: 1 }[key]; } // differs: the message or its place
{ const x: number = { ...named, ...named }[key]; }
{ const x = { a: 1, a: 2 }; } // differs: the message or its place
{ const x = { a: 1, ["a"]: 2 }; } // differs: the message or its place
