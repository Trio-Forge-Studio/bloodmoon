import { all, all_packaged, bounded, chosen, chosen_later, each, every, first, first_packaged, further, read, read_packaged, Reader } from "./asks";

// Each is `unknown` here, so that no expression has one of the types.
function values(from: unknown) {
	const [n, text] = (from as () => LuaTuple<[number, string]>)();
	return `${n} ${text}`;
}
function rows() {
	let n = 0;
	return (): LuaTuple<[number | undefined, string | undefined]> => {
		n++;
		if (n > 2) return $tuple(undefined, undefined);
		return $tuple(n, `row ${n}`);
	};
}
function spread(from: unknown) {
	const list = (from as (rows: unknown) => Array<[number, string]>)(rows());
	return list.map(([n, text]) => `${n} ${text}`).join(", ");
}
const one = (from: unknown) => (from as (rows: unknown) => string)(rows());

print(values(read), values(bounded), values(Reader.read), values(read_packaged));
print(spread(all));
print(spread(each));
print(spread(every));
print(spread(all_packaged));
print(one(first), one(first_packaged));
print(values(further), values(chosen), values(chosen_later));
