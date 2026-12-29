// rules: no-sequences [{ "allowInParentheses": false }]
declare let a: number;
declare let b: number;
declare function use(...args: Array<unknown>): number;

a = 1, b = 2;
(a = 1, b = 2);
((a = 1, b = 2));
use(1), use(2), use(3);
use((a, b), (a, b, 1));
if (a, b) use(1);
if ((a, b)) use(1);
while (a, b) use(1);
while ((a, b)) use(1);
do { use(1); } while (a, b);
do { use(1); } while ((a, b));
switch (a, b) { default: }
switch ((a, b)) { default: }
for (a = 1, b = 2; a < b; a++, b--) use(1);
for (a = 1; a, b; a++) use(1);
for (a = 1; (a, b); a++) use(1);
for (; a > 1; (a++, b++)) use(1);
for (const x of (a, [b])) use(x);
use(() => (a, b), () => ((a, b)), () => { return a, b; }, () => { return (a, b); });
use([a, b][(a, 0)], [a, b][a, 0], `${a, b}`, a > 1 ? (a, 1) : 2);
const c = (a, b);
if ((a /* , */ , b) > 1) use(c);
use((a) /* x */ , b), use(1);
(a, b), 1;
export {};
