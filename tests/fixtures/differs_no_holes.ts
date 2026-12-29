// A list of Luau ends where nothing follows. JavaScript also counts places that hold `undefined`.
const nothing = undefined as number | undefined;
const made = new Array<number>(3);
const ending = [1, 2, nothing];
print("made for three:", made.size());
print("ending in nothing:", ending.size());
made[0] = 5;
print("filled:", made.size(), made[0]);
print("filled as it is made:", new Array<number>(3, 0).size());
const short = [1];
short[5] = 3;
print("written far behind the end:", short.size(), short[5]);
const count = (...rest: Array<number | undefined>) => rest.size();
print("given nothing last:", count(1, nothing));
// A list that is spread begins where the one before it ends.
const letters = ["b", "c"];
const none = undefined as string | undefined;
const show = (name: string, got: Array<string | undefined>) => print(name, got[0], got[1], got[2], got[3]);
show("nothing before a spread:", [none, ...letters]);
show("one, and nothing before a spread:", ["a", none, ...letters]);
show("nothing at the end of what is spread:", [...["a", none], "z"]);
// These come out right.
show("nothing, but not right before it:", [none, "a", ...letters]);
show("nothing after a spread:", [...letters, none, "a"]);
show("without a spread:", [none, "a", none, "b"]);
show("a text for nothing:", [none ?? "", ...letters]);
export {};
