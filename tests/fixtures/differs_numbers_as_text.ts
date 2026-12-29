// Numbers in a text read as Luau writes them.
const text = (n: number) => `${n}`;
print("beyond all:", text(math.huge), text(-math.huge));
print("no number:", text(0 / 0));
print("less than nothing:", text(-0));
print("small:", text(1e-7));
print("large:", text(1e15), text(1e20), text(1e21));
print("the same in both:", text(0.1 + 0.2), text(1.5), text(-7), text(123456789));
export {};
