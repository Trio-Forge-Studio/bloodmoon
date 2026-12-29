// rules: @typescript-eslint/prefer-optional-chain [{ "checkAny": false }]
// fixes differ: the real rule's change what the program does
declare let text: { b?: string } | string | undefined;
declare let count: { b?: string } | number | undefined;
declare let big: { b?: string } | bigint | undefined;
declare let flag: { b?: string } | boolean | undefined;
declare let loose: any;
declare let dark: unknown;
declare function use(...args: Array<unknown>): void;
function all() {
	use(text?.toString(), count?.toString(), big?.toString(), loose && loose.b);
	use(!text?.toString(), !count?.toString(), !big?.toString(), !loose || !loose.b);
	use(flag && flag.valueOf(), !flag || !flag.valueOf(), dark?.toString(), !dark?.toString(), dark?.toString());
}
