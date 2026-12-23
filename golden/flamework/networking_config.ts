// Middleware is read before the names of the events are listed.
import { Networking } from "@flamework/networking";
interface A { m1(): void; m2(a: string): void; na: { x(): void; y(): void }; both: { p(): void }; nb: { q(): void } }
interface B { m2(): void; m3(): void; nc: { z(): void }; both: { r(): void; p(): void }; nd: { w(): void } }
const e = Networking.createEvent<A, B>();
export const s = e.createServer({ middleware: { m1: [], nb: { q: [] } } });
