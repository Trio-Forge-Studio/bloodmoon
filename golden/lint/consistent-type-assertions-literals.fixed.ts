// rules: @typescript-eslint/consistent-type-assertions [{ "objectLiteralTypeAssertions": "never", "arrayLiteralTypeAssertions": "allow-as-parameter" }]
interface T { x: number }
declare function use(...args: Array<unknown>): number;
const one = { x: 1 } as T;
const two = { x: 1 } as T;
use({ x: 1 } as T, [1] as Array<number>);
const three = [1] as Array<number>;
const four = [1] as [number];
const five = [1] as any;
const six = [1] as const;
const seven = { x: 1 } as string as T;
throw [1] as Array<number>;
