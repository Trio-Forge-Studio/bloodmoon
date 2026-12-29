type K = "a" | "b";
export class C {
	constructor(
		public a?: { [P in K]: P },
		public b?: { x: { [P in K]: P } },
		public c?: [/** a */ string, number],
		public d?: /* z */ "b" | /** y */ "a",
		public e?: (x: string) => void,
		public f?: K,
		public g?: Array<{
			/** doc */ a: string }>,
		public h?: string[] | { readonly [P in K]?: P },
		public i: { [P in K]: P } = undefined!,
		public j?: `a${string}`, public k?: K[], public l?: keyof C, public m?: C["f"], public o?: unknown[],
		private p?: { [P in K]: P }) {}
	q?: { [P in K]: P };
}
export const made = { c: null! as C["b"], t: null! as [
	string,
	number] };
export function f(a: { [P in K]: P } = undefined!, b: number) {}
