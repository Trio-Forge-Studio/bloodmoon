// rules: @typescript-eslint/strict-boolean-expressions, roblox-ts/lua-truthiness
declare let nothing: {};
declare let anyText: string & {};
declare let branded: string & { brand: "a" };
declare let optionalNothing: {} | undefined;
declare let part: { a: number };
declare let text: string | undefined;
declare let flag: boolean;
declare function use(...args: Array<unknown>): void;
declare function assert(value: unknown): asserts value;
declare const list: Array<{}>;
// The same expression.
if (nothing) use();
if (anyText) use();
if ((branded)) use();
while (nothing) use();
do use(); while (nothing);
for (; nothing; ) use();
use(nothing ? 1 : 2, !nothing, nothing && 1, nothing || 1);
if (nothing && flag) use();
if (!(nothing ?? flag)) use();
// Only one rule looks there.
if (flag && nothing) use();
if (nothing ?? anyText) use();
assert(nothing);
list.filter((x) => x);
// Other reports.
if (part) use();
if (text) use();
if (optionalNothing) use();
// A comment brings nothing back.
if (nothing) use(); // eslint-disable-line roblox-ts/lua-truthiness
// eslint-disable-next-line roblox-ts/lua-truthiness
if (nothing) use();
if (nothing) use(); // eslint-disable-line @typescript-eslint/strict-boolean-expressions
