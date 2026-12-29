const enum Msg { Join, Leave = 4, Ask }
enum Word { Yes = "yes", No = "no" }
interface Held { [Msg.Join]: (who: string) => void; [Word.Yes]: boolean; plain: string }
interface Bare { 0: string; yes: number }
declare const held: Held;
declare function on<K extends Msg & keyof Held>(m: K): Held[K];
declare function bare<K extends Msg & keyof Bare>(m: K): Bare[K];
declare function keyed<T>(k: keyof T): T;
// ---
on(Msg.Ask);
on(0);
on("plain");
on(Msg.Join)(1);
bare(Msg.Join); // missed: TypeScript 7.1 takes it
const a1: keyof Held = Msg.Ask;
const a2: keyof Held = 0;
const a3: keyof Held = 4;
const a4: keyof Held = "yes";
const a5: keyof Held = Word.No;
const a6: keyof Held & Word = "yes";
const a7: keyof Bare = Msg.Join;
const a8: keyof Bare = Word.Yes;
const a9: Bare = held;
const b1: Held = { plain: "a", [Word.Yes]: true }; // wording: as TypeScript 7.1 says it
const b2: Held = { plain: "a", [Word.Yes]: 1, [Msg.Join]: () => {} };
const b3: Held = { plain: "a", yes: true, 0: () => {}, [Msg.Ask]: 1 };
const b4: keyof { [Msg.Join]: 1 } = "x";
held[Msg.Ask];
const b5 = { [Msg.Join]: 1 }; const b6: { [Word.Yes]: 1 } = b5; // wording: as TypeScript 7.1 says it
keyed(Word.Yes);
const b7: { [K in keyof Held]: K }[Msg.Join] = 0; const b8: { [K in keyof Held]: K }[Word.Yes] = "yes";
interface C1 extends Held { [Msg.Join]: number }
class C2 implements Held { plain = "a"; [Word.Yes] = 1; }
keyed(0);
keyed(Msg.Join);
keyed("a");
enum Odd { "a b" = "odd" } keyed(Odd["a b"]);
interface D { a: string; "x y": number; [Word.No]: number } class C3 implements D { "a" = 1; ["x y"] = ""; "no" = ""; }
