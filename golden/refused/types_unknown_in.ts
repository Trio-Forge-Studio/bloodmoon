export {};
interface Held { one: unknown; two: {}; }
declare const held: Held;
// ---
function f(o: unknown) { if (o) { const p = o; return "a" in p; } return false; }
function f(o: unknown) { return "a" in o!; }
function f(o: unknown) { return "a" in o; }
function f(o: unknown) { return typeof o === "object" && o !== null && "a" in o; }
function f(o: unknown) { return typeof o === "object" && "a" in o; }
function f(o: {} | undefined) { if (o) { const p = o; return "a" in p; } return false; }
function f(o: unknown) { const p = o as {}; return "a" in p; }
if (held.one) print("a" in held.one);
if (held.two) print("a" in held.two);
if (held.one !== undefined) print("a" in (held.one));
try { print(1); } catch (e) { if (e) print("a" in e); }
function f(o: unknown) { if (o !== undefined && o !== null) return "a" in o; return false; }
function f(o: unknown) { let p = o; if (p) return "a" in p; return false; }
function f<T>(o: T) { if (o) return "a" in o; return false; }
function f(o: unknown) { if (o) return "a" in o && o.a; return false; }
