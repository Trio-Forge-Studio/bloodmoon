// What an index signature learns from an enum: its members, and the names behind its numbers.
enum Num { A, B }
enum Text { A = "a", B = "b" }
enum Both { A = 1, B = "b" }
declare const none: never;
declare function by_text<T>(x: { [k: string]: T }): T;
declare function by_number<T>(x: { [k: number]: T }): T;
declare function record<T>(x: Record<string, T>): T;
declare function some<T extends string | number>(x: Record<string, T>, of: keyof typeof x): T;
type Mixed = { a: 1; 0: 3; [k: number]: 3 };
type Plain = { a: 1; 0: 2 };
// ---
const v = by_text(Num), e: never = v;
const v = by_number(Num), e: never = v;
const v = record(Num), e: never = v;
const v = some(Num, "A"), e: never = v;
const v = by_text(Text), e: never = v; // wording: the union of all of an enum is not told from the enum
const v = by_number(Text), e: never = v;
const v = by_text(Both), e: never = v;
const v = by_number(Both), e: never = v;
const v = by_text(none as Mixed), e: never = v;
const v = by_number(none as Mixed), e: never = v;
const v = by_text(none as Plain), e: never = v;
const v = by_number(none as Plain), e: never = v;
const v: Num = by_text(Num); print(v);
