// The index signature of a mapped type can lead back to the type it is a part of.
type Optional<_> = { readonly _optional: unique symbol };
type Joined<T> = (T extends unknown ? (value: T) => void : never) extends (value: infer I) => void ? I : never;
type Sent<T, Out extends boolean> = T extends Array<any>
	? { [K in keyof T]: Sent<T[K] extends Optional<infer U> ? U | undefined : T[K], Out> }
	: T extends object
		? T extends Vector3 | CFrame
			? T
			: Joined<{ [K in keyof T]: T[K] extends Optional<infer U> ? { [_ in K]?: Sent<U, Out> } : { [_ in K]: Sent<T[K], Out> } }[keyof T]>
		: T;

type Codec<T> = {
	readonly _codec: unique symbol;
	write(this: void, value: Sent<T, false>): string;
	read(this: void, text: string): Sent<T, true>;
};
type OptionalCodec<T> = {
	readonly _optionalCodec: unique symbol;
	write(this: void, value?: Sent<T, false>): string;
	read(this: void, text: string): Sent<T, true> | undefined;
};
type ValueOf<T> = T extends Codec<infer U> ? U : T extends OptionalCodec<infer U> ? Optional<U> : T;

declare function words(): Codec<string>;
declare function counts(): Codec<number>;
declare function maybe<T extends Codec<any>>(codec: T): OptionalCodec<ValueOf<T>>;

export function run() {
	const name = maybe(words());
	const count = maybe(counts());
	const text: string | undefined = name.read(name.write("abc"));
	const size: number | undefined = count.read(count.write(2));
	print(text !== undefined ? text.upper() : "none", (size ?? 0) + 1);
	print(name.read(name.write()) === undefined);
}
