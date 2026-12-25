// rules: @typescript-eslint/consistent-type-assertions [{ "assertionStyle": "angle-bracket", "objectLiteralTypeAssertions": "never", "arrayLiteralTypeAssertions": "allow-as-parameter" }]
declare const a: unknown;
declare function use(...args: Array<unknown>): number;
const one = a as string;
const two = ["a"] as const;
const three = a as (string | number);
const four = a as unknown as string;
const five = <string>a;
const six = <{ x: number }>{ x: 1 };
const seven = <Array<number>>[1];
const eight = <const>{ x: 1 };
const nine = <any>{ x: 1 };
const ten = <unknown>[1];
use(<{ x: number }>{ x: 1 }, <Array<number>>[1]);
const eleven = { x: 1 } as { x: number };
