// Fields over what one half of the base reads and the other writes, and a base whose type argument leads back to the class.
declare function mix<T, U>(a: T, b: U): T & U;
declare function hold<B>(b: B): new () => { held: B };
declare class Reads {
	constructor(...args: any[]);
	get name(): string;
}
declare class Writes {
	constructor(...args: any[]);
	set name(v: string);
}
class Named extends mix(Reads, Writes) {
	name = "a";
}
print(new Named().name);
class Between extends mix(Writes, Reads) {}
class Last extends Between {
	name = "b";
	shout() {
		return this.name.upper();
	}
}
print(new Last().shout());
declare class Doc<P> {
	of: P;
}
declare class Item extends Doc<typeof Holder> {}
declare class Holder extends hold(Item) {}
const holder = new Holder();
print(new holder.held().of === Holder);
