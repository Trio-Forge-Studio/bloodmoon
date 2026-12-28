// Middleware is read before the names of the events are listed.
import { t as t } from "@rbxts/t";
import { Networking } from "@flamework/networking";
interface A {
    m1(): void;
    m2(a: string): void;
    na: {
        x(): void;
        y(): void;
    };
    both: {
        p(): void;
    };
    nb: {
        q(): void;
    };
}
interface B {
    m2(): void;
    m3(): void;
    nc: {
        z(): void;
    };
    both: {
        r(): void;
        p(): void;
    };
    nd: {
        w(): void;
    };
}
const e = Networking.createEvent<A, B>("networking_config@e" as never);
export const s = e.createServer({
    middleware: { ["m1" as "m1"]: [], ["nb" as "nb"]: { ["q" as "q"]: [] } }
}, { "incomingIds": [
        "m1" as never,
        "m2" as never
    ] as never as never, "incoming": { "m1": [
            [],
            undefined
        ] as never, "m2": [
            [
                t["string"]
            ],
            undefined
        ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
        "m2" as never,
        "m3" as never
    ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [
        "both" as never,
        "na" as never,
        "nb" as never,
        "nc" as never,
        "nd" as never
    ] as never as never, "namespaces": { "na": { "incomingIds": [
                "x" as never,
                "y" as never
            ] as never as never, "incoming": { "x": [
                    [],
                    undefined
                ] as never, "y": [
                    [],
                    undefined
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "both": { "incomingIds": [
                "p" as never
            ] as never as never, "incoming": { "p": [
                    [],
                    undefined
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                "p" as never,
                "r" as never
            ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "nb": { "incomingIds": [
                "q" as never
            ] as never as never, "incoming": { "q": [
                    [],
                    undefined
                ] as never } as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "nc": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                "z" as never
            ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never, "nd": { "incomingIds": [] as never as never, "incoming": {} as never as never, "incomingUnreliable": {} as never as never, "outgoingIds": [
                "w" as never
            ] as never as never, "outgoingUnreliable": {} as never as never, "namespaceIds": [] as never as never, "namespaces": {} as never as never } as never } as never as never } as never);
