// rules: @typescript-eslint/consistent-type-assertions [{ "objectLiteralTypeAssertions": "allow-as-parameter", "arrayLiteralTypeAssertions": "never" }]
import React from "@rbxts/react";
namespace N { export interface T { x: number } }
interface T { x: number }
declare function use(...args: Array<unknown>): number;
declare function tag(texts: TemplateStringsArray, ...args: Array<unknown>): string;
declare class Box { constructor(value: unknown) }
const one = { x: 1 } as T;
const two = ({ x: 1 }) as N.T;
const three = { x: 1 } as const;
const four = { x: 1 } as any;
const five = { x: 1 } as unknown;
const six = [1] as Array<number>;
const seven = [1] as const;
const eight = { a: { x: 1 } as T };
use({ x: 1 } as T, ({ x: 1 } as T), [1] as Array<number>, ...[1] as Array<number>);
use?.({ x: 1 } as T);
({ x: 1 } as T).x;
({ use } as { use: () => void }).use();
({} as () => void)();
new Box({ x: 1 } as T);
tag`${{ x: 1 } as T}`;
const nine = `${{ x: 1 } as T}`;
function ten(x = { x: 1 } as T, { y = { x: 1 } as T }: { y?: T }, [z = { x: 1 } as T]: Array<T>) { return { x: 1 } as T; }
let y: T, z: T;
({ y = { x: 1 } as T } = {} as { y?: T });
({ y: z = { x: 1 } as T } = {} as { y?: T });
[z = { x: 1 } as T] = [] as Array<T>;
z = y = { x: 1 } as T;
const eleven = [z = { x: 1 } as T];
const twelve = () => ({ x: 1 } as T);
const thirteen = <frame Size={{ x: 1 } as never} {...{ x: 1 } as T}>{{ x: 1 } as never}</frame>;
class Fourteen { x = { x: 1 } as T; constructor(private y = { x: 1 } as T) {} }
throw { x: 1 } as T;
