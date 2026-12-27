enum Num { Zero, One, Two = 5 }
enum Word { Yes = "yes", No = "no" }
declare function numbered<K extends Num & keyof { 0: string; yes: number }>(m: K): K;
// ---
const v: 9 = {} as Num.Zero & 0;
const v: 9 = {} as 0 & Num.Zero;
const v: 9 = {} as Num.One & 0;
const v: 9 = {} as Num & 5;
const v: 9 = {} as Num & (0 | 5);
const v: 9 = {} as (0 | 1 | 2) & Num;
const v: 9 = {} as Word.Yes & "yes";
const v: 9 = {} as Word & ("yes" | "none");
const v: 9 = {} as Word & "none";
const v: 9 = {} as Num.Zero & 0 & 1;
const v: 9 = {} as Num.Zero & 0 & number;
const v: 0 & Num.Zero = 0;
const v: 0 & Num.Zero = Num.Zero;
const v: Num & 1 = Num.Zero;
const v: 9 = {} as { a: 0 } & { a: Num.Zero };
const v: 9 = {} as { a: 0 } & { a: Num.One };
numbered(Num.Zero);
numbered(Num.One);
