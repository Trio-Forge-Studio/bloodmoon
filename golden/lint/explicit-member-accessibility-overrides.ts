// rules: @typescript-eslint/explicit-member-accessibility [{ "accessibility": "no-public", "overrides": { "accessors": "explicit", "constructors": "off", "methods": "explicit", "parameterProperties": "off", "properties": "no-public" } }]
export class A {
	a = 1;
	public b = 1;
	public constructor(readonly t: number, public readonly v = 1) {}
	aa() {}
	public bb() {}
	get kk() { return 1; }
	public get ll() { return 1; }
}
