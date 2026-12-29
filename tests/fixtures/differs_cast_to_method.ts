// A function that only a cast makes a method. In Luau it gets the object as its first argument.
interface Shop {
	buy(count: number): number;
}
const shop = { buy: (count: number) => count } as unknown as Shop;
const made: unknown = { buy: (count: number) => count };
const known: { buy: (count: number) => number } = { buy: count => count };

print(shop.buy(1));
print((made as Shop).buy(2));
print(known.buy(3));
export {};
