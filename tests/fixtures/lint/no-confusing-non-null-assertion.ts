// rules: @typescript-eslint/no-confusing-non-null-assertion
declare let a: number | undefined, b: number | undefined, key: "x" | undefined;
declare const o: { x?: number; list?: number[]; made?: unknown };
declare class Part { size: number; }
a! = 1;
a! == b;
a! === b;
key! in o;
o.made! instanceof Part;
// Only the last word on the left counts.
export const all = [1 + b! === 3, -a! == b, o.x! === b, o.list![0]! == a, o.list![0] == a, a! == b! == true];
o.x! = 1;
o.list![0] = 1;
o.list![0]! = 1;
// Nothing to confuse.
(a!) = 1;
(a!) == b;
((o.made!)) instanceof Part;
a! += 1;
a! != b;
a! !== b;
a! < 1;
a! ?? b;
a == b!;
a = b!;
// Apart, on lines of their own, and with comments.
a!
	=== b;
a! /* here */ === b;
(a! /* here */) === b;
(a! === b);
(a)! === b;
if (a! === b || (key! in o)) for (a! = 0; a! === 0; a! = 1) o.x! = a! = 2;
// A default in a pattern is no assignment, but what makes one is.
[a! = 1] = [2];
({ x: a! = 1 } = o);
[a = b! = 1] = [2];
[a!] = [2];
function f(c = (a! = 1), d = b! === 1) { return [c, d]; }
f();
