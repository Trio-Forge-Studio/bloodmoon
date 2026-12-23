declare const n: number;
// ---
print(globalThis);
print(undefined, n);
type E = globalThis.String; const e: E | undefined = undefined; print(e);
