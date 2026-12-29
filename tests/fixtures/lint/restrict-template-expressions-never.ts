// rules: @typescript-eslint/restrict-template-expressions
interface Row { [name: string]: unknown }
export function shown<T extends Row, C extends string & keyof T>(v: Exclude<T[C], unknown>, w: Extract<T[C], string>, x: Exclude<T[C], string>) {
	print(`${v}`, `${w}`, `${x}`);
}
