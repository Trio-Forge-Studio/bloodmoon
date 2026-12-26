// rules: @typescript-eslint/prefer-nullish-coalescing [{ "ignoreIfStatements": true, "ignoreTernaryTests": true, "ignoreMixedLogicalExpressions": true, "ignoreBooleanCoercion": true }]
declare let s: string | undefined;
declare let n: number | undefined;
declare let big: bigint | undefined;
declare let flag: boolean | undefined;
declare let yes: true | undefined;
declare let word: "a" | undefined;
declare let part: Part | undefined;
declare let nil: string | null;
declare let mixed: string | number | undefined;
declare let tagged: (string & { tag: 1 }) | undefined;
declare let loose: any;
declare let dark: unknown;
enum Tool { Saw = "saw", Axe = "axe" }
enum Kind { One, Two }
declare let tool: Tool | undefined;
declare let kind: Kind | undefined;
declare function use(...args: Array<unknown>): void;
function reads() {
	use(s || 1, n || 1, big || 1, flag || 1, yes || 1, word || 1, part || 1, mixed || 1, tagged || 1, loose || 1, dark || 1, tool || 1, kind || 1);
	use(s ? s : 1, n ? n : 1, part ? part : 1, s === undefined ? 1 : s, part === undefined ? 1 : part, loose ? loose : 1);
}
function writes0() {
	s ||= "a";
}
function writes1() {
	part ||= undefined;
}
function writes2() {
	if (!s) s = "a";
}
function writes3() {
	if (!part) part = undefined;
}
function writes4() {
	if (s === undefined) s = "a";
}
function conditions() {
	if (s || nil) use(1);
	if (part || s) use(1);
	use(part || s ? 1 : 2, (part ? part : s) ? 1 : 2, !(part || s));
	while (part ? part : s) use(1);
	use(part && s || nil, part || s && nil, part || (nil || s && n), (part || nil) && s, part || nil, (part && s) ?? (part || s));
	part ||= (s && undefined) as undefined;
	use(Boolean(part || s), Boolean(part ? part : s), Boolean(sure() ? part || s : 1), Boolean((use(1), part || s)), Boolean(!(part || s)));
	use(Boolean((part ? part : s) || n), Boolean(1, part || s), new Boolean(part || s), Boolean());
	declare function sure(): boolean;
}
function own(Boolean: (x: unknown) => void) {
	Boolean(part || s);
}
export { own, reads, conditions, writes0, writes1, writes2, writes3, writes4 };
