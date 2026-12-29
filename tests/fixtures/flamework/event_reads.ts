// Reads from objects whose keys Flamework hides.
interface Hidden {
	readonly _flamework_key_obfuscation: "remotes";
}
interface Sender {
	(count: number): void;
	fire(count: number): void;
}
type Events = Hidden & { buy: Sender; "two words": Sender; list: Sender[]; chat: Hidden & { say: Sender } };
declare const events: Events;
declare const maybe: Events | undefined;
declare const either: Events | (Hidden & { buy: Sender });
declare function events_of(): Events;
declare const plain: { events: Events; buy: Sender };

events.buy(1);
events.buy.fire(1);
events["buy"].fire(2);
events["two words"](3);
events.chat.say.fire(4);
events.chat["say"](5);
events["chat" as "chat"].say(6);
events["chat" as const]["say" as "say"](7);
plain.buy(8);
plain.events.buy(9);
events_of().buy(10);
(events).buy(11);
either.buy(12);
maybe!.buy(13);
if (maybe) {
	maybe.chat.say(14);
}
maybe?.buy(15);
const { buy } = events;
buy(16);
print(events.list[0], events /* here */ .buy, typeIs(events.buy, "table"));
const call = (from: Events) => from.chat.say;
call(events)(17);
for (const sender of events.list) {
	sender(18);
}

class Shop {
	events = events;
	open() {
		this.events.buy(19);
		return () => this.events.chat.say(20);
	}
}
print(new Shop().events.buy, `${events.chat.say}`);
