// The order of names that several namespaces and both sides share.
import { t as t } from "@rbxts/t";
import { Networking } from "@flamework/networking";
type Early = "zeta" | "bought";
const first: Early = "zeta";
print(first, "sold" as "sold" | "kept");
interface ToServer {
    sold(): void;
    zeta(): void;
    alpha(kind: "x" | "alpha" | "bought"): void;
    shared: {
        one(): void;
        sold(): void;
    };
    mine: {
        two(): void;
    };
    middle: {
        deep: {
            b(): void;
            a(): void;
        };
        other: {
            c(): void;
        };
    };
}
interface ToClient {
    kept(): void;
    alpha(): void;
    bought(): void;
    yours: {
        three(): void;
    };
    middle: {
        other: {
            d(): void;
        };
        last: {
            e(): void;
        };
    };
    shared: {
        sold(): void;
        one(): void;
        zero(): void;
    };
}
interface Extended extends ToServer {
    more(): void;
    earlier: {
        f(): void;
    };
}
const events = Networking.createEvent<ToServer, ToClient>("networking_order@events" as never);
export const server = events.createServer({}, { "incomingIds": [
        "zeta" as never,
        "sold" as never,
        "alpha" as never
    ] as never as never, "incoming": { "zeta": [
            [],
            undefined
        ] as never, "sold": [
            [],
            undefined
        ] as never, "alpha": [
            [
                t["literalList"]([
                    "bought",
                    "x",
                    "alpha"
                ])
            ],
            undefined
        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
        "alpha" as never,
        "bought" as never,
        "kept" as never
    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [
        "yours" as never,
        "middle" as never,
        "shared" as never,
        "mine" as never
    ] as never as never, "namespaces": { "middle": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [
                "deep" as never,
                "other" as never,
                "last" as never
            ] as never as never, "namespaces": { "deep": { "incomingIds": [
                        "b" as never,
                        "a" as never
                    ] as never as never, "incoming": { "b": [
                            [],
                            undefined
                        ] as never, "a": [
                            [],
                            undefined
                        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "other": { "incomingIds": [
                        "c" as never
                    ] as never as never, "incoming": { "c": [
                            [],
                            undefined
                        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                        "d" as never
                    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "last": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                        "e" as never
                    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never } as never as never } as never, "shared": { "incomingIds": [
                "sold" as never,
                "one" as never
            ] as never as never, "incoming": { "sold": [
                    [],
                    undefined
                ] as never, "one": [
                    [],
                    undefined
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                "sold" as never,
                "one" as never,
                "zero" as never
            ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "mine": { "incomingIds": [
                "two" as never
            ] as never as never, "incoming": { "two": [
                    [],
                    undefined
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "yours": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                "three" as never
            ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never } as never as never } as never);
export const client = events.createClient({}, { "incomingIds": [
        "alpha" as never,
        "bought" as never,
        "kept" as never
    ] as never as never, "incoming": { "bought": [
            [],
            undefined
        ] as never, "kept": [
            [],
            undefined
        ] as never, "alpha": [
            [],
            undefined
        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
        "zeta" as never,
        "sold" as never,
        "alpha" as never
    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [
        "yours" as never,
        "middle" as never,
        "shared" as never,
        "mine" as never
    ] as never as never, "namespaces": { "yours": { "incomingIds": [
                "three" as never
            ] as never as never, "incoming": { "three": [
                    [],
                    undefined
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "middle": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [
                "deep" as never,
                "other" as never,
                "last" as never
            ] as never as never, "namespaces": { "other": { "incomingIds": [
                        "d" as never
                    ] as never as never, "incoming": { "d": [
                            [],
                            undefined
                        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                        "c" as never
                    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "last": { "incomingIds": [
                        "e" as never
                    ] as never as never, "incoming": { "e": [
                            [],
                            undefined
                        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "deep": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                        "b" as never,
                        "a" as never
                    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never } as never as never } as never, "shared": { "incomingIds": [
                "sold" as never,
                "one" as never,
                "zero" as never
            ] as never as never, "incoming": { "sold": [
                    [],
                    undefined
                ] as never, "one": [
                    [],
                    undefined
                ] as never, "zero": [
                    [],
                    undefined
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                "sold" as never,
                "one" as never
            ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "mine": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                "two" as never
            ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never } as never as never } as never);
export const extended = Networking.createEvent<Extended, ToClient>("networking_order@extended.createServer" as never).createServer({}, { "incomingIds": [
        "zeta" as never,
        "sold" as never,
        "alpha" as never,
        "more" as never
    ] as never as never, "incoming": { "zeta": [
            [],
            undefined
        ] as never, "sold": [
            [],
            undefined
        ] as never, "alpha": [
            [
                t["literalList"]([
                    "bought",
                    "x",
                    "alpha"
                ])
            ],
            undefined
        ] as never, "more": [
            [],
            undefined
        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
        "alpha" as never,
        "bought" as never,
        "kept" as never
    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [
        "yours" as never,
        "middle" as never,
        "shared" as never,
        "mine" as never,
        "earlier" as never
    ] as never as never, "namespaces": { "middle": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [
                "deep" as never,
                "other" as never,
                "last" as never
            ] as never as never, "namespaces": { "deep": { "incomingIds": [
                        "b" as never,
                        "a" as never
                    ] as never as never, "incoming": { "b": [
                            [],
                            undefined
                        ] as never, "a": [
                            [],
                            undefined
                        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "other": { "incomingIds": [
                        "c" as never
                    ] as never as never, "incoming": { "c": [
                            [],
                            undefined
                        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                        "d" as never
                    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "last": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                        "e" as never
                    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never } as never as never } as never, "shared": { "incomingIds": [
                "sold" as never,
                "one" as never
            ] as never as never, "incoming": { "sold": [
                    [],
                    undefined
                ] as never, "one": [
                    [],
                    undefined
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                "sold" as never,
                "one" as never,
                "zero" as never
            ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "mine": { "incomingIds": [
                "two" as never
            ] as never as never, "incoming": { "two": [
                    [],
                    undefined
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "earlier": { "incomingIds": [
                "f" as never
            ] as never as never, "incoming": { "f": [
                    [],
                    undefined
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "yours": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                "three" as never
            ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never } as never as never } as never);
export const swapped = Networking.createEvent<ToClient, ToServer>("networking_order@swapped.createServer" as never).createServer({}, { "incomingIds": [
        "alpha" as never,
        "bought" as never,
        "kept" as never
    ] as never as never, "incoming": { "bought": [
            [],
            undefined
        ] as never, "kept": [
            [],
            undefined
        ] as never, "alpha": [
            [],
            undefined
        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
        "zeta" as never,
        "sold" as never,
        "alpha" as never
    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [
        "yours" as never,
        "middle" as never,
        "shared" as never,
        "mine" as never
    ] as never as never, "namespaces": { "yours": { "incomingIds": [
                "three" as never
            ] as never as never, "incoming": { "three": [
                    [],
                    undefined
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "middle": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [
                "deep" as never,
                "other" as never,
                "last" as never
            ] as never as never, "namespaces": { "other": { "incomingIds": [
                        "d" as never
                    ] as never as never, "incoming": { "d": [
                            [],
                            undefined
                        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                        "c" as never
                    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "last": { "incomingIds": [
                        "e" as never
                    ] as never as never, "incoming": { "e": [
                            [],
                            undefined
                        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "deep": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                        "b" as never,
                        "a" as never
                    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never } as never as never } as never, "shared": { "incomingIds": [
                "sold" as never,
                "one" as never,
                "zero" as never
            ] as never as never, "incoming": { "sold": [
                    [],
                    undefined
                ] as never, "one": [
                    [],
                    undefined
                ] as never, "zero": [
                    [],
                    undefined
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                "sold" as never,
                "one" as never
            ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "mine": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                "two" as never
            ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never } as never as never } as never);
