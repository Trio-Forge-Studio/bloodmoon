// rules: no-constant-condition [{ "checkLoops": false }]
declare const a: boolean;
declare function use(x: number): void;

while (true) { if (a) break; }
while (1) { if (a) break; }
do { use(1); } while (true);
for (; true;) { if (a) break; }
if (true) use(1);
export function* made(): Generator<number> {
	while (true) { yield 1; }
	while (true) { use(1); }
}
