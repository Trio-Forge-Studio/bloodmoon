declare function get(): string;
declare function run(f: () => void): void;
// ---
{ let x!: string; print(x); }
{ let x: string; print(x); }
{ let x!: string, y: string; print(x, y); }
{ let x!: string, y!: number; print(x, y); }
{ let x!: string; run(() => { x = get(); }); print(x.size()); }
{ let x!: string; const n: number = x; } // differs: the message or its place
{ let x! = "a"; } // differs: the message or its place
{ let x!: string = "a"; } // differs: the message or its place
{ let x!; } // differs: the message or its place
{ const x!: string = "a"; } // differs: the message or its place
declare let x!: string; // differs: the message or its place
{ let x!: string; { print(x); } switch (1 as number) { case 1: let y!: string; print(y); } }
{ function f() { let x!: number; return x + 1; } }
{ let x!: string | number; if (typeIs(x, "string")) print(x.size()); }
