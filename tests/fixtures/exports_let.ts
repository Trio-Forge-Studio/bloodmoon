//!native
export let count = 0;
let other = "a";
export { other as shown, other as last };
let quiet = 1;
export const fixed = 5;
export function bump() {
	count++;
	other += count;
	quiet = count;
	return quiet;
}
if (count > 1) other = "b";
export let empty: number | undefined;
export let { p, q = 2 } = { p: 1 } as { p: number; q?: number };
print(p, q, empty);
