// The numbers that name the members of a type are made when its keys are read, before those a function gives.
interface Numbered {
	5: string;
	7: string;
}

export function named(key: keyof Numbered) {
	return key;
}

export function scale(size?: string) {
	switch (size) {
		case "small":
			return 1.5;
		case "large":
			return 7;
		case "medium":
			return 5;
		default:
			return 2;
	}
}
