declare function num(): number;
declare function text(): string;
declare function take(s: string): void;
declare let v: string | number | undefined;
declare const o: { a?: string };
// ---
{ let s: string | undefined = "a"; while (num() > 1) { take(s); s = undefined; } } // wording: the message
{ let s: string | undefined = "a"; do { take(s); if (num() > 1) { s = undefined; continue; } } while (num() > 1); } // wording: the message
{ let s: string | undefined = "a"; for (let i = 0; i < 3; i++) { take(s); if (i > 1) { s = undefined; continue; } s = "b"; } } // wording: the message
{ let s: string | undefined = "a"; for (const x of [1, 2]) { switch (x) { case 1: s = undefined; continue; } s = "b"; } take(s); } // wording: the message
{ let s: string | undefined = "a"; for (const x of [1, 2]) { (() => { s = undefined; })(); } take(s); } // wording: the message
{ let s: string | undefined; s = "a"; while (true) { if (num() > 1) { s = undefined; break; } } take(s); }
{ let s: string | number = 1; for (; num() > 1; s = text()) s + 1; }
{ let a: string | undefined = "a", b: string | undefined = "b"; while (num() > 1) { take(a); a = b; b = undefined; } } // wording: the message
{ o.a = "a"; while (num() > 1) { take(o.a); delete o.a; } } // wording: the message
{ v = 1; v++; v.size(); } // differs: the message or its place
{ v = "a"; v += 1; v = v - 1; }
{ v = "a"; while (num() > 1) { while (num() > 2) v = 1; v.size(); } } // differs: the message or its place
