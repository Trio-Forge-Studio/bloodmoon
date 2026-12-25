// rules: @typescript-eslint/explicit-member-accessibility, @typescript-eslint/explicit-function-return-type, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
const own = (...args: Array<unknown>): void => print(...args);
const other = (...args: Array<unknown>) => own;
export class Marked {
	@own get a() { return 1; }
	@own @other(1) get b(): number { return 1; }
	@own public get c() { return 1; }
	@own // why
	set d(v: number) { print(v); }
	@own private static get e() { return 1; }
	@own f() { return 1; }
	@own g = () => 1;
	get h() { return 1; }
}
