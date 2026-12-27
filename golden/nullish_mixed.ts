// TypeScript wants parentheses where `??` meets `&&` or `||`, but not everywhere.
const none = undefined as number | undefined;
const zero = 0 as number | undefined;
const one = 1 as number | undefined;
let held: unknown;
held = none || zero ?? one;
print(held);
held = one && none ?? 2;
print(held);
held = none ?? one && zero;
print(held);
held ??= none && one ?? 3;
print(held);
print(none || one ?? zero ?? 4);
print((none ?? zero) || one, none ?? (zero || one));
