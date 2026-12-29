// Two types of one method are put in order by the type parameters that its signature names. A type that is declared inside a generic
// brings none of them with it, and `typeof x` only those that `x` is declared under. So the `T` that only `v = x` brings in does not
// count here, but where the signature asks for `typeof x` itself.
type All<U> = (U extends unknown ? (x: U) => void : never) extends (x: infer I) => void ? I : never;
type Last<U> = All<U extends unknown ? () => U : never> extends () => infer L ? L : never;
const flag = 1;

const make = <K>(k: K) => {
	interface Local {}
	enum Kind {
		A,
	}
	print(k);
	return {
		ofInterface: <T, U>(x: T) => ({
			m(u: U, v = x, w?: Local): U {
				return u;
			},
		}),
		ofMember: <T, U>(x: T) => ({
			m(u: U, v = x, w?: Kind.A): U {
				return u;
			},
		}),
		ofOutside: <T, U>(x: T) => ({
			m(u: U, v = x, w?: typeof flag): U {
				return u;
			},
		}),
		ofAround: <T, U>(x: T) => ({
			m(u: U, v = x, w?: Array<typeof k>): U {
				return u;
			},
		}),
		ofOwn: <T, U>(x: T) => ({
			m(u: U, v = x, w?: typeof x): U {
				return u;
			},
		}),
	};
};
const made = make(0);

const ofInterface = 0 as unknown as ReturnType<
	Last<ReturnType<typeof made.ofInterface<number, string>>["m"] | ReturnType<typeof made.ofInterface<string, number>>["m"]>
>;
const ofMember = 0 as unknown as ReturnType<
	Last<ReturnType<typeof made.ofMember<number, string>>["m"] | ReturnType<typeof made.ofMember<string, number>>["m"]>
>;
const ofOutside = 0 as unknown as ReturnType<
	Last<ReturnType<typeof made.ofOutside<number, string>>["m"] | ReturnType<typeof made.ofOutside<string, number>>["m"]>
>;
const ofAround = 0 as unknown as ReturnType<
	Last<ReturnType<typeof made.ofAround<number, string>>["m"] | ReturnType<typeof made.ofAround<string, number>>["m"]>
>;
const ofOwn = "" as unknown as ReturnType<
	Last<ReturnType<typeof made.ofOwn<number, string>>["m"] | ReturnType<typeof made.ofOwn<string, number>>["m"]>
>;

print(ofInterface ? 1 : 2, ofMember ? 3 : 4, ofOutside ? 5 : 6, ofAround ? 7 : 8, ofOwn ? 9 : 10);
