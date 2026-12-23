interface Bytes {
	readonly [index: number]: string | undefined;
}
type Text = string & Bytes;
declare const text: Text;
declare const maybe: Text | undefined;
declare const index: number;
declare const digits: "0" | "1";
declare const either: number | "2";
declare function find(): Text;
declare function where(): number;
export {};

let i = 0;
print(text[0], text[1], text[index], text[i], text[i + 1], text[i - 1], text[index * 2]);
print(text[-1], text[1.5], text[i++], text[++i]);
print(find()[0], find()[where()], text[where()], find()[i++]);
print(maybe?.[0], maybe?.[i], maybe?.[where()], maybe![1]);
declare const sets: { some?: Set<number>; deep?: { set?: Set<number> } };
print(sets.some?.add(1), sets.some?.add(1)?.add(2), sets.deep?.set?.add(3), sets.deep?.set?.add(3).add(4).size());
print(text["0"], text[digits], text[either]);
print(text[text.size() - 1]);
const first = text[0];
if (first === "a" || text[i] !== undefined) print(first);
function last<T extends Text>(of: T) {
	return of[of.size() - 1];
}
last(text);
text[index];
find()[0];
find()[-1];
declare const words: string[];
declare const two: [number, string];
print(words["0"], two["1"], two[digits]);
