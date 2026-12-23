declare function n(): number;
declare let i: number;
declare let u: number | undefined;
declare let s: string;
declare const o: { a?: number; r: number; readonly q?: number; f(): void; g: () => void };
declare const arr: Array<number | undefined>;
// ---
{ const f = () => { i, n(); }; }
{ const f = () => { i++, n(); }; }
{ const f = () => { n(), i; }; }
{ const f = () => { (i), n(); }; }
{ const f = () => { -i, n(); }; }
{ const f = () => { i + n(), n(); }; }
{ const f = () => { i + 1, n(); }; }
{ const f = () => { "a", n(); }; }
{ const f = () => { !i, n(); }; }
{ const f = () => { [n()], n(); }; }
{ const f = () => { const x = ({}, 1); }; }
{ const f = () => { const x = (() => 1, 1); }; }
{ const f = () => { const x = (0, n)(); }; }
{ const f = () => { const x = (0, o.g)(); }; }
{ const f = () => { const x = (1, o.g)(); }; }
{ const f = () => { const x = (void 0, 1); }; }
{ const f = () => { const x = (i as number, 1); }; }
{ const f = () => { const x = (u!, 1); }; }
{ const f = () => { const x = (i = 1, 1); }; }
{ const f = () => { const x = (n() ? 1 : 2, 1); }; }
{ const f = () => { const x = (n() ? n() : 2, 1); }; }
{ const f = () => { const x = (`a${i}`, 1); }; }
{ const f = () => { const x = (typeIs(i, "number"), 1); }; }
{ const f = () => { const x = (o.a, 1); }; }
{ const f = () => { const x = (undefined, 1); }; }
{ const f = () => { u += 1; }; }
{ const f = () => { u! += 1; }; }
{ const f = () => { u!++; }; }
{ const f = () => { u++; }; } // differs: the message or its place
{ const f = () => { arr[0] += 1; }; } // differs: the message or its place
{ const f = () => { arr[0]! += 1; }; }
{ const f = () => { o.a! |= 1; }; }
{ const f = () => { s -= 1; }; } // differs: the message or its place
{ const f = () => { i += "a"; }; }
{ const f = () => { i += u; }; }
{ const f = () => { s += u; }; }
{ const f = () => { u ??= "a"; }; } // differs: the message or its place
{ const f = () => { i ??= 1; }; }
{ const f = () => { i &&= "a"; }; } // differs: the message or its place
{ const f = () => { u ||= n(); }; }
{ const f = () => { u ??= 1; const x: number = u; }; }
{ const f = () => { u ||= 1; const x: number = u; }; }
{ const f = () => { u &&= 1; const x: number = u; }; } // differs: the message or its place
{ const f = () => { const x: number = (u ??= 1); }; }
{ const f = () => { const x: string = (u &&= 1); }; } // differs: the message or its place
{ const f = () => { o.r ??= 1; }; }
{ const f = () => { o.q = 1; }; } // differs: the message or its place
{ const f = () => { o.q ??= 1; }; } // differs: the message or its place
{ const f = () => { delete o.a; }; }
{ const f = () => { delete o.r; }; }
{ const f = () => { delete o.q; }; }
{ const f = () => { delete o; }; } // differs: the message or its place
{ const f = () => { delete i; }; } // differs: the message or its place
{ const f = () => { delete arr[0]; }; }
{ const f = () => { delete arr; }; } // differs: the message or its place
{ const f = () => { delete n(); }; }
{ const f = () => { const x: string = delete o.a; }; } // differs: the message or its place
{ const f = () => { const x: string = void 0; }; } // differs: the message or its place
{ const f = () => { const x: number = void n(); }; } // differs: the message or its place
{ const f = () => { const x: undefined = void n(); }; }
