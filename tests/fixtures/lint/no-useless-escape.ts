// rules: no-useless-escape
declare const n: number;
declare const tag: (texts: TemplateStringsArray, ...rest: Array<unknown>) => string;
export const strings = [
	"\a", '\'', "\'", '\"', "\"", "\\", "\n\r\t\v\b\f", "\0", "\x41", "A", "\u{41}", "\d\w", "\#", "\é", "\𝄞", "a\
b", "\\d", "\\\d", "\$", "\{", "\`", "é\-", "\ ", "\0\a",
];
export const templates = [
	`\a`, `\``, `\'`, `\"`, `\$`, `\${n}`, `$\{n}`, `\$\{n}`, `\{`, `\\`, `\n`, `$\{`, `\$a`, `${n}\a${n}\$${n}`, `\#${n}`, `a\
b`, `\${${n}\}`, `${`\a`}\b\c`, `\
\-`,
];
export const tagged = [tag`\a`, tag`\a${n}\b\c`, tag`${"\a"}${`\a`}`];
export type T = "\a" | `\a` | `\a${number}\-`;
export enum E { "\a" = "\-" }
export const o = { "\a": 1, ["\b\c"]: 2 };
export const got = o["\a"];
