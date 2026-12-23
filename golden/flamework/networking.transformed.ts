// Events and functions, with the guards of what they receive.
import { t as t } from "@rbxts/t";
import { Networking } from "@flamework/networking";
interface ClientToServer {
    buy(item: string, count: number): void;
    move: Networking.Unreliable<(to: Vector3) => void>;
    chat: {
        say(text: string, ...rest: string[]): void;
    };
}
interface ServerToClient {
    bought(item: string): void;
}
interface ServerFunctions {
    ask(question: string): number;
}
interface ClientFunctions {
    reply(): string | undefined;
}
export const GlobalEvents = Networking.createEvent<ClientToServer, ServerToClient>("networking@GlobalEvents" as never);
export const GlobalFunctions = Networking.createFunction<ServerFunctions, ClientFunctions>("networking@GlobalFunctions" as never);
export const Events = GlobalEvents.createServer({}, { "incomingIds": [
        "buy" as never,
        "move" as never
    ] as never as never, "incoming": { "buy": [
            [
                t["string"],
                t["number"]
            ],
            undefined
        ] as never, "move": [
            [
                t["Vector3"]
            ],
            undefined
        ] as never } as never as never, "incomingUnreliable": { "move": true as never } as never as never, "outgoingIds": [
        "bought" as never
    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [
        "chat" as never
    ] as never as never, "namespaces": { "chat": { "incomingIds": [
                "say" as never
            ] as never as never, "incoming": { "say": [
                    [
                        t["string"]
                    ],
                    t["string"]
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never } as never as never } as never);
export const Functions = GlobalFunctions.createServer({
    defaultTimeout: 5
}, { "incomingIds": [
        "ask" as never
    ] as never as never, "incoming": { "ask": [
            [
                t["string"]
            ],
            undefined
        ] as never } as never as never, "outgoingIds": [
        "reply" as never
    ] as never as never, "outgoing": { "reply": t["optional"](t["string"]) as never } as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never);
Events["buy" as "buy"].connect((player, item, count) => print(player, item, count));
Events["chat" as "chat"]["say" as "say"].connect((player, text) => print(player, text));
