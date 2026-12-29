// `export { count }` of an imported `let` gives the value that it has when that file has loaded, and `export default count` the
// value of its line.
import byDefault, { count, held, length, MORE, name, other, step } from "./mid";
import { count as again, name as nameAgain, size } from "./relay";
import relayed from "./relay";
import { count as starred } from "./star";
import * as mid from "./mid";
import * as relay from "./relay";

print(count, other, byDefault, length, step, held, MORE);
print(name ?? "nobody", name === undefined, nameAgain ?? "nobody");
print(again, size, relayed, starred);
print(mid.count, mid.other, mid.default, mid.length, relay.count, relay.size, relay.default, relay.first);

export { count, other };
export default byDefault;
