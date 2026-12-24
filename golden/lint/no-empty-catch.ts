// rules: no-empty [{ "allowEmptyCatch": true }]
declare const a: boolean;
declare function use(...args: Array<unknown>): number;

if (a) {}
if (a) { } else {}
if (a) { /* nothing */ } else { // nothing
}
if (a) {
	use(1);
} else if (!a) {
}
while (a) {}
do {} while (a);
for (;;) { }
for (const x of [1]) { }
for (const x of [1]) use(x);
try {} catch {}
try { use(1); } catch (e) {} finally {}
try { use(1); } catch (e) { /* fine */ } finally { }
{}
{ {} }
switch (use(1)) {}
switch (use(1)) { /* nothing */ }
switch (use(1) /* here */) { }
switch ((use(1))) /* here */ {
}
switch (use(1)) { case 1: {} case 2: { } default: }
function f() {}
const g = (): void => {};
class Held {
	static {}
	public constructor() {}
	public m(): void {}
	public get x(): number { {} return 1; }
}
namespace Empty {}
declare global {}
if (a) ;
use(f, g, Held, {}, function () {});
export {};
