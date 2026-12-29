// Two types of one method are put in order by the type parameters that it names. TypeScript does not read the body of a method
// with a written return type to find them, so the `T` that only `v = x` brings in does not count here, whatever the body says.
type All<U> = (U extends unknown ? (x: U) => void : never) extends (x: infer I) => void ? I : never;
type Last<U> = All<U extends unknown ? () => U : never> extends () => infer L ? L : never;

const ofEnum = <T, U>(x: T) => ({
	m(u: U, v = x): U {
		enum E {
			A,
		}
		let y: E.A;
		print(y!);
		return u;
	},
});

const ofName = <T, U>(x: T) => ({
	m(u: U, v = x): U {
		let y: T | undefined;
		print(y);
		return u;
	},
});

const first = 0 as unknown as ReturnType<Last<ReturnType<typeof ofEnum<number, string>>["m"] | ReturnType<typeof ofEnum<string, number>>["m"]>>;
const second = 0 as unknown as ReturnType<Last<ReturnType<typeof ofName<number, string>>["m"] | ReturnType<typeof ofName<string, number>>["m"]>>;

print(first ? 1 : 2, second ? 3 : 4);
