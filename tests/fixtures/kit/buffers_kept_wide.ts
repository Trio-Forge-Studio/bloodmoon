// What `buffers_kept.ts` holds, for unions of more than 255: the number of one takes two bytes.
import { toBuffer } from "bloodmoon";

/** Of `packages/library/modules/buffer_text.help.luau`: reads `data` from the text of its type, and compares it with `value`. */
declare function readsFromText(this: void, data: buffer, text: string, value: unknown): void;

function hex(data: buffer) {
	return buffer.tostring(data).gsub(".", c => "%02x".format(c.byte()[0]))[0];
}
function kept(value: unknown, data: buffer, text: string, wanted: string) {
	assert(hex(data) === wanted, hex(data));
	readsFromText(data, text, value);
}

type Digit = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
/** 300 of them, in this order. */
type Word = `w${0 | 1 | 2}${Digit}${Digit}`;
const quoted: Array<string> = [];
for (let i = 0; i < 300; i++) quoted.push("'w%03d'".format(i));

const words: Array<Word> = ["w000", "w254", "w255", "w299"];
kept(words, toBuffer<Array<Word>>(words), `[${quoted.join("|")}]`, "019f12d1787e2f" + "04" + "0100" + "ff00" + "0001" + "2c01");

type Union = { [K in Word]: { kind: K } }[Word];
const union: Array<Union> = [{ kind: "w000" }, { kind: "w254" }, { kind: "w255" }, { kind: "w299" }];
kept(union, toBuffer<Array<Union>>(union), `[by 'kind'<${quoted.map(q => `${q}={}`).join(";")}>]`, "01b5bea2e01573" + "04" + "0100" + "ff00" + "0001" + "2c01");
