// rules: no-constant-condition
declare const a: boolean;
declare const n: number;
declare const s: string;
declare let v: number;
declare let maybe: boolean | undefined;
declare function use(...args: Array<unknown>): number;
declare const enum Side { Left, Right }
class Made {}

if (true) use(1);
if (false) use(1); else if ((0)) use(2); else if ("") use(3);
if (a) use(1);
if ("a" + "b") use(1);
if (1 + n) use(1);
if (1 === 1) use(1);
if (!true) use(1);
if (!a) use(1);
if (!!1) use(1);
if (-1) use(1);
if (~n) use(1);
if (typeof n) use(1);
if (typeof n === "number") use(1);
if (typeof 1 === "number") use(1);
if (void use(1)) use(2);
if (undefined) use(1);
if ([]) use(1);
if ([a]) use(1);
if ([a] === undefined) use(1);
if ([1, , 2] === undefined) use(1);
if ([...[1]] === undefined) use(1);
if ([...[n]] === undefined) use(1);
if ({}) use(1);
if ({ a } === undefined) use(1);
if (() => a) use(1);
if (function (): boolean { return a; }) use(1);
if (class {}) use(1);
if (new Made()) use(1);
if (new Made() === undefined) use(1);
if (``) use(1);
if (`a`) use(1);
if (`a${n}`) use(1);
if (`${n}`) use(1);
if (`${1}`) use(1);
if (`a${n}` === "a") use(1);
if (`${"a"}` === "a") use(1);
if (v = 1) use(1);
if (v = n) use(1);
if (v += 1) use(1);
if (maybe ||= true) use(1);
if (maybe ||= false) use(1);
if (maybe &&= false) use(1);
if (maybe &&= true) use(1);
if (maybe ??= true) use(1);
if (use(1), true) use(1);
if (true, a) use(1);
if (a || true) use(1);
if (a || false) use(1);
if (a && false) use(1);
if (a && true) use(1);
if (true || a) use(1);
if (false || a) use(1);
if (false && a) use(1);
if (true && a) use(1);
if (a ?? true) use(1);
if (true ?? a) use(1);
if (true ?? false) use(1);
if (a || (n > 1 || true)) use(1);
if (a && (n > 1 || true)) use(1);
if (a && (n > 1 && 0)) use(1);
if (a || (n > 1 && "x")) use(1);
if (a && void use(1)) use(1);
if (a || void use(1)) use(1);
if ((a || 1) === 1) use(1);
if ((1 || a) === 1) use(1);
if ((1 && 2) === 1) use(1);
if ((a, 2) === 1) use(1);
if ((v = 2) === 1) use(1);
if ((maybe ||= true) === true) use(1);
if (true as boolean) use(1);
if (true!) use(1);
if (Side.Left) use(1);
if (use(1) || use(2)) use(1);
if (a ? true : true) use(1);
if (n > 1) use(1);
if (1 > n || 2 > 1) use(1);
if (use) use(1);
use(true ? 1 : 2, (1) ? 1 : 2, a ? 1 : 2, (s, "x") ? 1 : 2);
use(true ? (false ? 1 : 2) : a ? 1 : 2);

while (true) { if (a) break; }
while ((true)) { if (a) break; }
while (1) { if (a) break; }
while (!false) { if (a) break; }
while (a) { if (true) break; }
while (true && !!1) { if (a) break; }
do { use(1); } while (true);
do { use(1); } while (false);
do { use(1); } while (a);
for (; true;) { if (a) break; }
for (;;) { if (a) break; }
for (let i = 0; "x"; i++) { if (i > 1) break; }
for (let i = 0; i < 1; i++) { while (1) break; }

export function* made(): Generator<number, void, boolean> {
	while (1) { yield 1; }
	while (1) { use(1); }
	do { yield 1; } while (1);
	do { yield 1; do { use(1); } while (1); } while (1);
	while (1) { const f = function* (): Generator<number> { yield 1; }; use(f); }
	while (1) { const f = (): number => 1; use(f); yield 1; }
	for (; 1;) { yield 1; }
	for (let i = yield 1; 1;) { use(i); }
	for (; 1; yield 1) { use(1); }
	while (1) { while (1) { yield 1; } }
	if (1) { yield 1; }
	while (1) { class Held { public f(): void { while (1) use(2); } } use(Held); yield 1; }
	yield 2;
	while (1) use(3);
}
export {};
