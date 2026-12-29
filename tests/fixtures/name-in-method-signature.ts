// Two types of one method are put in order by the type parameters that its signature names. A type that is declared inside a generic
// brings none of them with it, and `typeof x` only those that `x` is declared under. So the `T` that only `v = x` brings in does not
// count here, but where the signature asks for `typeof x` itself. `this` counts for `typeof` of what the class declares, and a
// method without a written return type in the signature counts every parameter.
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
		ofMethod: <T, U>(x: T) => ({
			m(
				u: U,
				v = {
					n() {
						return 1;
					},
				},
			): U {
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
const ofMethod = "" as unknown as ReturnType<
	Last<ReturnType<typeof made.ofMethod<number, string>>["m"] | ReturnType<typeof made.ofMethod<string, number>>["m"]>
>;

class Base<T> {
	m(u: T, v = this, w?: typeof u): T {
		return u;
	}
}
class Text extends Base<number> {
	q = "b";
}
class Count extends Base<number> {
	q = 1;
}
const textFirst = "" as unknown as NonNullable<Parameters<Last<Text["m"] | Count["m"]>>[1]>["q"];
const countFirst = "" as unknown as NonNullable<Parameters<Last<Count["m"] | Text["m"]>>[1]>["q"];

print(ofInterface ? 1 : 2, ofMember ? 3 : 4, ofOutside ? 5 : 6, ofAround ? 7 : 8, ofOwn ? 9 : 10);
print(ofMethod ? 11 : 12, textFirst ? 13 : 14, countFirst ? 15 : 16);
