declare const maybe: number | undefined, un: unknown, vec: Vector3, yes: boolean, code: Enum.KeyCode, text: string, whatever: any;
declare const list: Record<string, number>;
// ---
print({ [maybe]: 1 });
print({ [un]: 1 });
print({ [vec]: 1 });
print({ [yes]: 1 });
print({ [code]: 1 });
print({ [undefined]: 1 });
print({ [text]: 1, [5]: 2, [`a${text}`]: 3 });
print({ [code.Name]: 1, [code.Value]: 2 });
print({ a: 1, [vec]() {} });
const { [text]: x } = list; print(x);
function f<T extends number | string>(x: T) { return list[x]; } // wording: TypeScript names the alias
function f<T extends number>(x: T) { return list[x]; }
function f<T extends string>(x: T) { return list[x]; }
