interface Round {
	kind: "round";
	radius: number;
}
interface Flat {
	kind: "flat";
	width: number;
}
export type Shape = Round | Flat;
export function shape(): Shape {
	return { kind: "round", radius: 1 };
}
export const part = game.Workspace.FindFirstChildOfClass("Part");
export const form = shape();
export const holder: { readonly part?: Part; loose?: Part } = {};
export const parts: { [name: string]: Part | undefined } = {};
export const key = tostring(1);
export namespace Things {
	export const thing = game.Workspace.FindFirstChildOfClass("Part");
}
const main = game.Workspace.FindFirstChildOfClass("Model");
export default main;
