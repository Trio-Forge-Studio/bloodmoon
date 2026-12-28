import { Held } from "./held";

type Either = Held<string>["get"] | Held<number>["get"];
export function tell(got: ReturnType<UnionToIntersection<Either>>) {
	return got ? "something" : "nothing";
}
