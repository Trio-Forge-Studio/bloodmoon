export const some = "a" as string;
export { some as again };
export const made = { [some]: 1 };
export class Far {
	[some] = 1;
}
