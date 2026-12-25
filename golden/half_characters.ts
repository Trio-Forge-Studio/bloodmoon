// Strings with one half of a character beyond U+FFFF, and text whose case changes its length.
type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

type High = "\uD83D";
type Low = "\uDE00";
const met: [Same<`${High}${Low}`, "😀">, Same<"\u{D83D}\u{DE00}", "😀">, Same<"\u{D83D}\uDE00", "😀">] = [true, true, true];
const apart: [Same<`${High}-${Low}`, "\uD83D-\uDE00">, Same<`${Low}${High}`, "\uDE00\uD83D">] = [true, true];
const others: [Same<High, "\\uD83D">, Same<High, "\uD83E">, Same<High, "�">, Same<High, "\u{10F83D}">] = [
	false,
	false,
	false,
	false,
];

type First<S extends string> = S extends `${infer H}${infer _}` ? H : never;
type Rest<S extends string> = S extends `${infer _}${infer R}` ? R : never;
const cut: [Same<First<"\uD800abc">, "\uD800">, Same<Rest<"\uD800abc">, "abc">] = [true, true];

type Cases = [
	Same<Uppercase<"\uD800a">, "\uD800A">,
	Same<Lowercase<"A\uD800B">, "a\uD800b">,
	Same<Capitalize<"\uDC00x">, "\uDC00x">,
	Same<Uppercase<"straße" | "ﬁ" | "ŉ">, "STRASSE" | "FI" | "ʼN">,
	Same<Capitalize<"ßa">, "SSa">,
	Same<Lowercase<"İΟΣ ΣΑΣ">, "i̇ος σας">,
	Same<Uncapitalize<"ΟΣ">, "οΣ">,
];
const cases: Cases = [true, true, true, true, true, true, true];

const enum Inlined {
	Half = "a\uDC00b",
	Pair = "\uD83D" + "\uDE00",
	Longer = `${Half}\uD83D`,
	Own = "\u{10F83D}",
}
enum Kept {
	Half = "\uD800",
	Pair = `\uD83D${"\uDE00"}`,
	Own = "􏠀",
}
function parts(texts: TemplateStringsArray, ...held: unknown[]) {
	return texts;
}
const same: Inlined.Pair extends "😀" ? true : false = true;
print(Inlined.Half, Inlined.Pair, Inlined.Longer, Inlined.Own);
print(Kept.Half, Kept.Pair, Kept.Own);
print(parts`\uD800${1}😀${2}\u{10F800}`);
print(met, apart, others, cut, cases, same);

export {};
