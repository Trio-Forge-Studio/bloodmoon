// rules: no-duplicate-case
declare const kind: string;
declare const list: { a: { b: string }; f: (x: number) => string };
declare function use(x: unknown): void;

switch (kind) {
	case "a":
		use(1);
		break;
	case "b":
	case "a":
		use(2);
		break;
	case 'a':
		use(3);
		break;
	case `a`:
	case (`a`):
		break;
	case list.a.b:
	case list . a /* inside */ .b:
	case list.a["b"]:
		use(4);
	case ((list.a.b)):
	case list.f(1):
	case list.f( 1 ):
	case list.f((1)):
	default:
		use(5);
}

switch (kind) {
	case "a": {
		switch (kind) {
			case "a":
			case "c":
		}
	}
	case "c":
		break;
	case "c": // the last one
}

switch (true) {
	case kind === "x" || kind === "y":
	case kind === "y" || kind === "x":
	case kind === "x"||kind==="y":
	case kind === "x" ||
		// again
		kind === "y":
		use(6);
		use(7);
}
export {};
