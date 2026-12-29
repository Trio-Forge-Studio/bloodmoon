import { E, N } from "./merged";
declare module "./merged" {
	interface Only { a: number }
	namespace N { type Id = 1; }
}
const id: N.Id = 1;
print(E.A, N.a, id);
export {};
