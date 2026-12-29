declare namespace A { // open
	// lead
	const x: number; // x
	const a /** an */ : /** at */ string /** ae */, // next
		b: number; /** bb */
	// tail
}
declare namespace B { /** open */
	const x: number;
	/** tail */
}
declare global /** g */ {
	const q /* q */ : 1 /* q */;
}
type M1 = {
	/** doc */
	[K in "a"]: K; // after
	/** tail */
};
type M2 = { /** same */ readonly [K in "a"]?: K /** k */ };
type M3 = {
	// up
	-readonly [/** in */ K /** kk */ in /** c */ "a" /** ca */ as /** as */ K /** ea */] /** mm */ -?: /** t */ K /** kt */; };
type I1 /** n */ </** t */ T /** te */ extends /** b */ string /** se */ = /** d */ "a" /** de */> /** gt */ = T;
type F2 = </** T */ T>( // open
	...a: T[] // rest
	) => void;
type P3 = `a${/** x */ string /** y */}b`;
type P8 = keyof /** a */ (/** b */ string /** c */) /** d */ [] /** e */;
interface J { // open
	a: string // a
	(): void; // call
	b: number
	// tail
}
