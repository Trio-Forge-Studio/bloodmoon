// What the things a decorator is put on must be: `@metadata {@link TYPE constraint}`.
interface Mark {
	(target: defined, key?: string, descriptor?: defined): never;
	_flamework_Decorator: never;
}
interface Given {
	_flamework_Parameters: never;
}

interface Tagged {
	tag(): string;
}
type Handler = (id: number, name: string) => void;
type Shape = { new (...args: never[]): Tagged };

/** @metadata {@link Handler constraint} */
declare const OnMessage: (() => Mark) & Given;
/** @metadata {@link Shape constraint} reflect */
declare const NeedsTag: (() => Mark) & Given;
/** @metadata {@link Tagged constraint} */
declare const Loose: (() => Mark) & Given;

declare class Base {
	tag(): string;
}
/** @metadata {@link Base constraint} */
declare const Extends: (() => Mark) & Given;
/** @metadata {@link Callback constraint} */
declare const Anything: (() => Mark) & Given;

@NeedsTag()
@Extends()
@Loose()
export class Player {
	tag() {
		return "player";
	}

	@OnMessage()
	receive(id: number) {
		print(id);
	}

	@OnMessage()
	@Anything()
	ignore() {}

	@Anything()
	static make = (id: number) => id;
}

@Loose()
export class Untagged {}
