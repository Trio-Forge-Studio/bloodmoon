// A `<` whose right side is followed by a template: the first guess, type arguments, is wrong.
function said(ok: boolean, text: string) {
	return `${ok}: ${text}`;
}
function sized(width: number) {
	return { width, of: (n: number) => width + n };
}
const LIMIT = 5;

print(said(sized(1).width < LIMIT, `width ${sized(2).width} under ${LIMIT}px`));
print(said(LIMIT < LIMIT, `same ${LIMIT}`));
print(said(LIMIT < LIMIT, `first ${sized(3).of(4)} then ${`inner ${sized(5).width < LIMIT ? "a" : `b ${LIMIT}`} end`}!`), said(true, "x"));
print(`outer ${said(sized(1).width < LIMIT, `in ${sized(6).width}`)} rest`);
const list = [LIMIT < LIMIT, `t ${sized(7).width}`, LIMIT > 1];
print(list.size());
const of = (a = LIMIT < 6, b = `d ${sized(8).width}`) => `${a} ${b}`;
print(of());
export {};
