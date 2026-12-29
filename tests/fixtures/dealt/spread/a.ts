// A Map in another file, which is no matter of the spread.
// known: it is refused for the first member of the union, and Lower.macro_only takes the one made first
export function scores() {
    const result = new Map<string, number>();
    result.set("score", 10);
    return result;
}
