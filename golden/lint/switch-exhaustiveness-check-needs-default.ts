// rules: @typescript-eslint/switch-exhaustiveness-check [{ "requireDefaultForNonUnion": true, "defaultCaseCommentPattern": "^skip\\\\s?default$" }]
declare const pair: "a" | "b";
declare const n: number;
declare const some: "a" | number;
declare const branded: ("x" & { brand: 1 }) | "y";
declare const never: never;
declare const shape: Enum.PartType;
switch (pair) {
	case "a":
	default:
		print(1);
}
switch (pair) {
	case "a":
	case "b":
		break;
	default: {
		print(1);
	}
}
switch (pair) {
	case "a":
	case "b":
	// no default
}
switch (pair) {
	case "a": // No Default
}
switch (pair) {
	case "a":
	// no default
	// but why
}
switch (pair) {
	default:
	case "a":
	case "b":
}
switch (pair) {
	case "a":
		/* skip default */
}
switch (pair) {
	case "a":
	case "b":
		print(1); /* skip default */
}
switch (pair) {
	case "a":
	case "b": // SKIP default
}
switch (n) {
	case 1:
}
switch (n) {}
switch (n) {
	case 1:
	default:
}
switch (n) {
	case 1:
	// no default
}
switch (some) {
	case 1:
}
switch (some) {
	case "a":
	case 1:
}
switch (some) {
	case "a":
	default:
}
switch (branded) {
	case "y":
}
switch (branded) {
	case "y":
	case "x" as "x" & { brand: 1 }:
	default:
}
switch (never) {
	default:
}
switch (never) {}
switch (shape) {
	case Enum.PartType.Ball:
}
switch (shape) {
	case Enum.PartType.Ball:
	default:
}
switch (shape) {
	case Enum.PartType.Ball:
	// no default
}
export {};
