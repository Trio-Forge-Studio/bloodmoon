// rules: @typescript-eslint/prefer-optional-chain [{ "allowPotentiallyUnsafeFixesThatModifyTheReturnTypeIKnowWhatImDoing": true }]
declare let a: { sure: { c: string; f(): void }; b?: { c: string } } | undefined;
declare function use(...args: Array<unknown>): void;
function all() {
	if (a?.sure) use(1);
	if (a?.sure.c === "a") use(1);
	if ("a" === a?.sure.c) use(1);
	if (a?.sure.c !== "a") use(1);
	if (a?.b?.c === "a") use(1);
	if (a?.sure.c === "a") use(1);
	use((a || {}).b, a?.sure, a?.sure.c === "a");
	a?.sure.f();
}
