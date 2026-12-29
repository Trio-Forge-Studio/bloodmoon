// A union keeps its name when one of its members is left out because another one covers it.
interface Thing {
	kind: string;
}
interface Door extends Thing {
	open: boolean;
	inside: Content;
}
type Part = Thing | string | number;
type Content = Part | Door | boolean | undefined;
type Only = Thing | Door;
type Other = Door | bigint;
declare const thing: Thing;
declare const door: Door;
declare const content: Content;
declare const only: Only;
declare const other: Other;
declare const held: { content?: Content };
declare const flag: boolean;
export const either = () => {
	if (flag) return thing;
	else return content;
};
export const chosen = () => (flag ? thing : content);
export const list = [thing, content];
export const rest = () => {
	if (flag) return content;
	return undefined;
};
export const inside = () => {
	if (flag) return thing;
	else return held.content;
};
export const one = flag ? thing : only;
export const both = [thing, door];
export const two = flag ? content : only;
export const more = flag ? thing : other;
export const wider = flag ? content : 5n;
export const covered = flag ? thing : (only as Only | string);
export class Room {
	constructor(private props: Readonly<{ made: () => Thing } & { content?: Content }>) {}
	show() {
		if (flag) {
			return this.props.made();
		} else {
			return this.props.content;
		}
	}
}
