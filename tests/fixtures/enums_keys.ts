export {};
const enum Msg { Join, Leave = 4, Ask }
enum Word { Yes = "yes", No = "no" }
interface Held {
	[Msg.Join]: (who: string) => void;
	[Msg.Leave]: () => number;
	[Word.Yes]: boolean;
	plain: string;
}
declare const held: Held;
function on<K extends Msg & keyof Held>(m: K): Held[K] {
	return held[m];
}
on(Msg.Join)("a");
print(on(Msg.Leave)());
function word<K extends keyof Held & Word>(w: K, value: Held[K]) {
	print(w, value);
}
word(Word.Yes, true);
const k1: keyof Held = Msg.Leave;
const k2: Extract<keyof Held, Msg> = Msg.Join;
const k3: Exclude<keyof Held, Msg | Word> = "plain";
print(k1, k2, k3);
const made = { [Msg.Join]: "j", [Word.No]: 1 };
const k4: keyof typeof made & Msg = Msg.Join;
const k5: keyof typeof made = Word.No;
print(made[k4], made[k5]);
class Store {
	[Msg.Ask] = 1;
	[Word.No] = "n";
}
const k6: keyof Store & Msg = Msg.Ask;
const k7: keyof Store & Word = Word.No;
print(new Store()[k6], new Store()[k7]);
type Flags = { [K in keyof Held]?: K };
const flags: Flags = { [Msg.Leave]: Msg.Leave, plain: "plain" };
type Of = Record<Msg, number>;
const k8: keyof Of & Msg.Ask = Msg.Ask;
type Names = { [K in keyof Held as K extends Msg ? K : never]: 1 };
const k9: keyof Names = Msg.Leave;
print(flags[Msg.Leave], k8, k9);
declare const listed: { [n: number]: string } & { [Msg.Join]: "x" };
print(listed[Msg.Join], listed[Msg.Ask]);
const spread = { ...made, more: 1 };
const k10: keyof typeof spread & Word = Word.No;
const { [Msg.Join]: first, ...rest } = made;
const k11: keyof typeof rest & Word = Word.No;
print(spread[k10], first, k11);
const byNumber: { [n: number]: string } = { [Msg.Join]: "a", [Msg.Leave]: "b" };
print(byNumber[Msg.Join]);
const { [Word.No]: second, ...left } = made;
const k12: keyof typeof left = Msg.Join;
print(second, left[k12]);
