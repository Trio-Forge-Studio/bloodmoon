// Numbers beyond 32 bits, and shifts by less than 0 or more than 31: JavaScript cuts both to what fits, and `bit32` doesn't.
const shift = (n: number, by: number) => [n << by, n >>> by];
print("by 31:", ...shift(1, 31).map(n => n >>> 0));
print("by 32:", ...shift(1, 32));
print("by 33:", ...shift(1, 33));
print("by -1:", ...shift(2, -1).map(n => n >>> 0));
const large = 1e21;
print("beyond 53 bits:", (large | 0) >>> 0, (large ^ 1) >>> 0);
print("beyond 32 bits:", 2 ** 32 + 5 | 0);
export {};
