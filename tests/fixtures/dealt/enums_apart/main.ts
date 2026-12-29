import { First, FirstWritten } from "./a";
import { Second } from "./b";
import { Fourth, FourthWritten } from "./c";
import { Counted } from "./counts";
import { Third, ThirdWritten } from "./d";
import { Late } from "./known_late";

print(First.One, First.Two, First.Three, Second.One, Second.Two, Second.Text);
print(Third.One, Third.Two, Third.Three, Fourth.One, Fourth.Two);
print(FirstWritten.One, FirstWritten.Two, FirstWritten.Three);
print(ThirdWritten.One, ThirdWritten.Two, ThirdWritten.Three, FourthWritten.One, FourthWritten.Two);
print(Late.One, Late.Two, Late.Size, Counted.One, Counted.Size);
