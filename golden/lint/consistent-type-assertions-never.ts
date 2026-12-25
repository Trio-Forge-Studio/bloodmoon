// rules: @typescript-eslint/consistent-type-assertions [{ "assertionStyle": "never" }]
declare const a: unknown;
const one = a as string;
const two = <string>a;
const three = ["a"] as const;
const four = <const>["a"];
const five = { x: 1 } as { x: number };
const six = a satisfies unknown;
const seven = a as unknown as string;
