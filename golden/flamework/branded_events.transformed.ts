// Records and maps whose keys are brands, as what events and functions take and give.
import { t as t } from "@rbxts/t";
import { Networking } from "@flamework/networking";
type UserId = string & {
    readonly brand: 1;
};
type Slot = number & {
    readonly slot: 1;
};
interface Sheet {
    title: string;
    [id: UserId]: string;
}
interface ToServer {
    scores(all: Record<UserId, number>): void;
    slots(all: Record<Slot, string>, more?: Partial<Record<UserId, number>>): void;
    mapped(all: {
        [K in UserId]: number;
    }, sheet: Sheet): void;
    maps(map: Map<UserId, number>, set: Set<Slot>): void;
    lists(all: Array<Record<UserId, number>>, ...rest: Array<Readonly<Record<Slot, number>>>): void;
    bags: {
        open(all: Record<UserId, Record<Slot, number>>): void;
    };
}
interface ToClient {
    changed(all: Record<UserId | "all", number>): void;
}
interface AskServer {
    read(id: UserId, all: Record<Slot, UserId>): Record<UserId, number>;
}
interface AskClient {
    ready(): Record<Slot, boolean> | undefined;
}
export const events = Networking.createEvent<ToServer, ToClient>("branded_events@events" as never);
export const functions = Networking.createFunction<AskServer, AskClient>("branded_events@functions" as never);
export const server = events.createServer({}, { "incomingIds": [
        "scores" as never,
        "slots" as never,
        "mapped" as never,
        "maps" as never,
        "lists" as never
    ] as never as never, "incoming": { "scores": [
            [
                t["map"](t["string"], t["number"])
            ],
            undefined
        ] as never, "slots": [
            [
                t["map"](t["number"], t["string"]),
                t["optional"](t["map"](t["string"], t["optional"](t["number"])))
            ],
            undefined
        ] as never, "mapped": [
            [
                t["map"](t["string"], t["number"]),
                t["intersection"](t["interface"]({
                    "title": t["string"]
                }), t["map"](t["string"], t["string"]))
            ],
            undefined
        ] as never, "maps": [
            [
                t["map"](t["string"], t["number"]),
                t["set"](t["number"])
            ],
            undefined
        ] as never, "lists": [
            [
                t["array"](t["map"](t["string"], t["number"]))
            ],
            t["map"](t["number"], t["number"])
        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
        "changed" as never
    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [
        "bags" as never
    ] as never as never, "namespaces": { "bags": { "incomingIds": [
                "open" as never
            ] as never as never, "incoming": { "open": [
                    [
                        t["map"](t["string"], t["map"](t["number"], t["number"]))
                    ],
                    undefined
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never } as never as never } as never);
export const client = events.createClient({}, { "incomingIds": [
        "changed" as never
    ] as never as never, "incoming": { "changed": [
            [
                t["intersection"](t["interface"]({
                    "all": t["number"]
                }), t["map"](t["string"], t["number"]))
            ],
            undefined
        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
        "scores" as never,
        "slots" as never,
        "mapped" as never,
        "maps" as never,
        "lists" as never
    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [
        "bags" as never
    ] as never as never, "namespaces": { "bags": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                "open" as never
            ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never } as never as never } as never);
export const answers = functions.createServer({}, { "incomingIds": [
        "read" as never
    ] as never as never, "incoming": { "read": [
            [
                t["string"],
                t["map"](t["number"], t["string"])
            ],
            undefined
        ] as never } as never as never, "outgoingIds": [
        "ready" as never
    ] as never as never, "outgoing": { "ready": t["optional"](t["map"](t["number"], t["boolean"])) as never } as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never);
export const asks = functions.createClient({}, { "incomingIds": [
        "ready" as never
    ] as never as never, "incoming": { "ready": [
            [],
            undefined
        ] as never } as never as never, "outgoingIds": [
        "read" as never
    ] as never as never, "outgoing": { "read": t["map"](t["string"], t["number"]) as never } as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never);
