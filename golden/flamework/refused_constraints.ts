// Things that are not what their decorator asks for.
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
/** @metadata {@link Shape constraint} */
declare const NeedsTag: (() => Mark) & Given;

@NeedsTag()
export class Untagged {
	@OnMessage()
	receive(id: string) {
		print(id);
	}

	@OnMessage()
	third(id: number, name: string, more: boolean) {
		print(id, name, more);
	}
}

/** @metadata {@link Handler constraint} */
interface Asks {}
export class Plain implements Asks {}
