// A class that stands behind a namespace and an interface of its name, and one whose namespaces are around it.
declare namespace Remote {
	const count: number;
}
interface Remote {
	fire(by: number): void;
}
declare class Remote {
	static readonly named: string;
	fire(): void;
}
namespace Late {
	export type Id = 1;
}
class Late {
	constructor(readonly id: Late.Id) {}
}
interface Late {
	extra?: Late.More;
}
namespace Late {
	export interface More {
		id: Id;
	}
}
namespace inner {
	export namespace Held {
		export type Id = 2;
	}
	class Kept {
		held: Held.Id = 2;
	}
	export const kept = new Kept();
}
export function remote(from: Remote) {
	from.fire(1);
	from.fire();
	print(Remote.count, Remote.named);
}
const late = new Late(1);
late.extra = { id: 1 };
print(late.id, late.extra.id, inner.kept.held);
