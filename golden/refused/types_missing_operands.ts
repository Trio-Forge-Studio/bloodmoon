interface Props { size: number; name?: string; count?: number }
declare const maybe: number | undefined;
declare const text: string | undefined;
declare const none: undefined;
declare const what: unknown;
declare const list: number[] | undefined;
declare const props: Props;
// ---
print(maybe * 2);
print(2 - maybe, maybe % maybe);
print(text * 2);
print(text ** text);
print(maybe + 1, 1 + maybe);
print(text + "a", maybe + "a");
print(maybe < 1, 1 >= maybe);
print(text < 1);
print(none + 1);
print(what + 1);
print(what < what);
print(-maybe, +maybe, ~maybe);
print(-what);
let n = maybe;⏎n++;
let s = text;⏎s--;
let t = maybe;⏎t += 1;
let u = text;⏎u -= 1;
props.count++;
props.count *= 2;
print(props.name! * 2);
for (const v of list) print(v);
for (const [i, v] of list!.map((x) => $tuple(x, x)) as LuaTuple<[number, number]>[] | undefined) print(i, v);
for (const v of none) print(v);
for (const v of what) print(v);
for (const c of text) print(c);
function f<K extends keyof Props>(x: Props[K]) { return x * 2; }
function f<K extends keyof Props>(x: Props[K], y: Props[K]) { return x + y; } // wording: NonNullable<Props[K]>
function f<K extends keyof Props>(x: Props[K], y: Props[K]) { return x < y; }
function f<K extends keyof Props>(x: Props[K]) { return -x; }
function f<K extends keyof Props>(x: Props[K]) { return ~x; }
function f<K extends keyof Props>(x: Props[K]) { let z = x;⏎z++;⏎return z; }
function f<T>(x: T) { return x + 1; }
function f<T extends number | undefined>(x: T) { return x * 2; }
function f<T extends number[] | undefined>(x: T) { for (const v of x) print(v); }
print("a" in props.name);
print(text in props);
print("a" in (props as Props | undefined));
function f(x: () => void) { return x ? x : undefined; }
function f(x: () => void) { return x ? (x) : undefined; }
function f(x: Callback, y: boolean) { return x && x; }
function f(x: { g: () => void }) { return x.g ? x.g : undefined; }
function f<T extends string | null>(x: T) { return x < "a"; }
function f<T extends { a?: number }>(x: T["a"]) { return x ** 2; }
