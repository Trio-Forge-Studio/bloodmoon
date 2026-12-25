// rules: @typescript-eslint/no-empty-object-type
interface One {}
export interface Two<T> {}
interface Three extends One {}
export default interface Four extends Two<1> {
	// nothing
}
interface Five extends One, Three {}
interface Six { a: {} }
interface Seven extends One { a: number }
declare const b: {}, c: { }, d: Array<{}>, e: ({}), f: {} | undefined;
type Eight = {};
type Nine<T extends {}> = T & {} & ({}) | {};
type Ten = { a: 1 } & {} & { b: {} };
type Eleven<T> = { [K in keyof T]: {} };
type Twelve = { } | object;
const g = {}, h = (a = {}) => a;
declare namespace Inside { interface One {} }
export type All = [Five, Six, Seven, Eight, Nine<1>, Ten, Eleven<1>, Twelve, typeof b, typeof c, typeof d, typeof e, typeof f, typeof g, typeof h, Inside.One];
