// Where the methods of our texts differ from JavaScript's, as `docs/differences.md` says.
declare global {
	interface String {
		trim(this: string): string;
		repeat(this: string, count: number): string;
		toUpperCase(this: string): string;
	}
}

export function letters(text: string) {
	print(text.toUpperCase());
}

export function blanks(text: string) {
	print(`[${text.trim()}]`);
}

export function below(count: number) {
	try {
		print(`[${"a".repeat(count)}]`);
	} catch {
		print("an error");
	}
}
