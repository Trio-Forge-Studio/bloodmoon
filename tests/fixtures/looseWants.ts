// What a union asks of a function when one of its members takes anything.
interface Handlers {
	Touched?: (part: BasePart) => void;
	Moved?: (by: Vector3, from: BasePart) => void;
}
declare function compose<T>(own?: Record<string, unknown> | T, theirs?: T): T | undefined;
declare const given: Handlers | undefined;

export const both = compose({ Touched: part => print(part.Name) }, given);
export const told = compose<Handlers>({ Moved: (by, from) => print(by.X, from.Size) }, given);
export const held: Record<string, unknown> | Handlers = { Touched: part => print(part.Name) };
export const some: { [key: string]: any } | Handlers = { Moved: by => print(by.Magnitude) };
