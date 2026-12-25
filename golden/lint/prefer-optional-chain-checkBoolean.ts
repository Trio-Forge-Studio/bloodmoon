// rules: @typescript-eslint/prefer-optional-chain [{ "checkBoolean": false }]
// fixes differ: the real rule's change what the program does
declare let text: { b?: string } | string | undefined;
declare let count: { b?: string } | number | undefined;
declare let big: { b?: string } | bigint | undefined;
declare let flag: { b?: string } | boolean | undefined;
declare let loose: any;
declare let dark: unknown;
declare function use(...args: Array<unknown>): void;
function all() {
	use(text && text.toString(), count && count.toString(), big && big.toString(), loose && loose.b);
	use(!text || !text.toString(), !count || !count.toString(), !big || !big.toString(), !loose || !loose.b);
	use(flag && flag.valueOf(), !flag || !flag.valueOf(), dark && dark.toString(), !dark || !dark.toString(), dark && dark && dark.toString());
}
