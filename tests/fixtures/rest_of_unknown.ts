// What nothing is known of can still be copied by a pattern that assigns.
const things = new Map<string, unknown>([["one", { a: 1 }]]);
let rest: object;
({ ...rest } = things.get("one"));
print((rest as { a: number }).a);
for ({ ...rest } of [things.get("one")]) print((rest as { a: number }).a + 1);
