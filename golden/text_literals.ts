/** One. */
print('a', "b", 'it\'s', "say \"x\"", '"', "'", '\u0041\a\z', '\uD83D\uDE00\\u0041', 'a\
b');
/**
 * Two
 *
 *   three
 */
print(`a\`b\u0041 {x} \{ \\{ ${1} line
two\
three`);
/*
	four
		five
*/
const o = { 'a': 1, "b c": 2, 'd"e': 3 };
print(o['a'], o['b c'], o['d"e']);
/* ! six */ /**/
/*** seven
   eight */
print(new Set(['a', 'b c', "d"]));
// nine
print(`${'a'}`, 'a' + 'b');
export {};
