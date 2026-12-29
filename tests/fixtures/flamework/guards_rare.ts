// Guards of enums with a brand, of what is called with `new`, of `thread` and of services.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;

// The brand is not there at run time, so only the enum is checked.
enum Rank {
	Guest,
	Member,
	Owner = 7,
}
enum Team {
	Red = "red",
	Blue = "blue",
}
enum Only {
	One,
}
type Branded<T> = T & { readonly _brand: "branded" };
export const isRank = guard<Branded<Rank>>();
export const isGuest = guard<Branded<Rank.Guest>>();
export const isBlue = guard<{ readonly _brand: "branded" } & Team.Blue>();
export const isOnly = guard<Branded<Only>>();
export const isMaybeTeam = guard<Branded<Team> | undefined>();
export const isMember = guard<{ rank: Branded<Rank>; teams: Array<Branded<Team>>; by: Map<Branded<Rank.Owner>, number> }>();
export const isTrue = guard<Branded<true>>();

// A function's own properties count, though none of them is checked.
interface Maker {
	new (size: number): string;
}
interface NamedMaker {
	new (size: number): string;
	title: string;
}
interface Makers {
	new (size: number): string;
	[name: string]: unknown;
}
abstract class Base {}
export const isMaker = guard<Maker>();
export const isNamedMaker = guard<NamedMaker>();
export const isMakers = guard<Makers>();
export const isNew = guard<new () => string>();
export const isAbstractNew = guard<abstract new () => string>();
export const isBase = guard<{ make: new () => Base; maybe?: new () => Base }>();
export const isBoth = guard<Maker & { a: number }>();

export const isThread = guard<thread>();
export const isWaiting = guard<{ waiting: thread; since?: thread; all: Array<thread> }>();
export const isEither = guard<thread | string>();

// Services with type parameters of their own.
export const isGame = guard<DataModel>();
export const isProvider = guard<ServiceProvider>();
export const isSettings = guard<GenericSettings>();
export const isUser = guard<UserSettings | undefined>();
export const isPages = guard<Pages<number>>();
export const isRemote = guard<RemoteEvent<(a: number) => void>>();
export const isTyped = guard<ServiceProvider<{ Players: Players }> & { Folder: Folder }>();
