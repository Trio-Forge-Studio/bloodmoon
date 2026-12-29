// Reads from objects whose keys Flamework hides.
interface Hidden {
    readonly _flamework_key_obfuscation: "remotes";
}
interface Sender {
    (count: number): void;
    fire(count: number): void;
}
type Events = Hidden & {
    buy: Sender;
    "two words": Sender;
    list: Sender[];
    chat: Hidden & {
        say: Sender;
    };
};
declare const events: Events;
declare const maybe: Events | undefined;
declare const either: Events | (Hidden & {
    buy: Sender;
});
declare function events_of(): Events;
declare const plain: {
    events: Events;
    buy: Sender;
};
events["buy" as "buy"](1);
events["buy" as "buy"].fire(1);
events["buy" as "buy"].fire(2);
events["two words" as "two words"](3);
events["chat" as "chat"]["say" as "say"].fire(4);
events["chat" as "chat"]["say" as "say"](5);
events["chat" as "chat"]["say" as "say"](6);
events["chat" as const]["say" as "say"](7);
plain.buy(8);
plain.events["buy" as "buy"](9);
events_of()["buy" as "buy"](10);
(events)["buy" as "buy"](11);
either["buy" as "buy"](12);
maybe!["buy" as "buy"](13);
if (maybe) {
    maybe["chat" as "chat"]["say" as "say"](14);
}
maybe?.buy(15);
const { buy } = events;
buy(16);
print(events["list" as "list"][0], events /* here */["buy" as "buy"], typeIs(events["buy" as "buy"], "table"));
const call = (from: Events) => from["chat" as "chat"]["say" as "say"];
call(events)(17);
for (const sender of events["list" as "list"]) {
    sender(18);
}
class Shop {
    events = events;
    open() {
        this.events["buy" as "buy"](19);
        return () => this.events["chat" as "chat"]["say" as "say"](20);
    }
}
print(new Shop().events["buy" as "buy"], `${events["chat" as "chat"]["say" as "say"]}`);
