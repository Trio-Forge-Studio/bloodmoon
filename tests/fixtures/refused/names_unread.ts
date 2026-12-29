// `map<U>` of a list needs a name for its `U` that is not in the type of the list. Here that type has a member that is not read
// yet: a property that a function gets below, or a getter.
interface V<T extends defined> { each(f: <W extends defined>(w: W, t: T) => W): void; }
declare function wrap<T extends defined>(t: T): V<T>;
declare function take<A extends defined>(each: (f: (w: A, t: never) => A) => void): A;
declare const words: V<string>;
export { words, wrap, take };
// ---
function f1(x = v4) { return x; }⏎const v4 = { get g() { return f1; } };⏎class C0 { p: Partial<[Partial<typeof f1>]> | undefined; }⏎class C4 extends C0 { p = f1(); }
function f1(x = v4) { return x; }⏎const v4 = { get g() { return f1; } };⏎interface C0 { p: Partial<[Partial<typeof f1>]> | undefined; }⏎class C4 implements C0 { p = v4; }
class C0 { p: Array<typeof f> = []; }⏎class C4 extends C0 { p = { a: 1 }; }⏎const f = () => 1;⏎f.held = () => 1; // wording: ours shows a function that is given to a property as a method
function use() { const r: never = [f].reduce((sum, s) => sum + s(), 0); return r; }⏎function f() { return 1; }⏎f.held = 1;
function use() { const r: never = [f].map(x => x.held); return [f].map(x => x.none); }⏎function f() { return 1; }⏎f.held = 1; // wording: ours shows the function by its name
function use() { return [f].map(s => s()); }⏎const f = () => 1;⏎f.held = f;⏎const u: never = use(); // differs: ours finds a function that holds itself too deep
class C { static s = [f].mapFiltered(s => s.held); }⏎const f = () => 1;⏎f.held = 1;
function f() { return 1; }⏎f.all = [f];⏎f.first = () => f.all.map(x => x()); // differs: ours finds a function that holds itself too deep
function use() { return [f].map(s => s()); }⏎function f() { return 1; }⏎f.inner = inner; f.all = () => 2;⏎function inner() { return [f].map(s => s()); }⏎inner.back = f; // differs: ours finds a function that holds itself too deep
function deep() { return [f].map(a => [a, f].map(b => [b, a].map(c => c.of(1)))); }⏎function f() { return 1; }⏎f.of = <U>(x: U) => [x];⏎const u: never = deep();
function use<T extends defined>(x: T) { const r: never = [f].map(s => s.of(x)); function f() { return 1; } f.of = (y: T) => [y].map(z => [z].map(w => w)); }
function use<U extends defined>(x: U) { const r: never = [f].map(s => s.of.map(y => [y].map(z => z))); function f() { return 1; } f.of = [x]; }
function use<U extends defined>(x: U) { const r: never = o().map(s => s.v.map(y => [y].map(z => z))); function o() { return [{ get v() { return [x]; } }]; } }
words.each((w, s) => { const r: never = [f].map(g => g.held); function f() { return 1; } f.held = w; return w; });
words.each((w, s) => { wrap(f).each((w2, g) => { let v = w2; v = g.held; return v; }); function f() { return 1; } f.held = w; return w; });
words.each((w, s) => { wrap(f).each((w2, g) => { const both: never = [w2, g.held, w]; return g.held; }); function f() { return 1; } f.held = w; return w; });
words.each((w, s) => { wrap([f, f]).each((w2, g) => { wrap(g).each((w3, h) => { const all: never = [w3, h[0].held, w2]; return w2; }); return w2; }); function f() { return 1; } f.held = w; return w; });
const o = { get v() { return [o].map(x => 1); } };⏎const u: never = [o].map(s => s.v);
words.each((w, s) => { function f() { return 1; } wrap(f).each((w2, g) => { f.held = w2; wrap(f).each((w3, h) => { let v = w3; v = h.held; const both: never = [w3, h.held, w2, w]; return v; }); return w2; }); return w; });
words.each((w, s) => { function f() { return 1; } f.held = w; const r: never = [f].map(g => { const inner = wrap(g).each; return [f].map(h => [h.held, g.held, wrap(h).each === inner]); }); return w; });
function f() { return 1; }⏎f.held = take(wrap(f).each);⏎wrap(f).each((w, g) => { let v = w; v = g.held; const both: never = [w, g.held]; return v; }); // differs: ours tells of the property too
function f() { return 1; }⏎f.held = () => take(wrap(f).each);⏎function use() { wrap(f).each((w, g) => { let v = w; v = g.held(); const both: never = [w, g.held()]; return v; }); } // wording: ours shows the function by its name
