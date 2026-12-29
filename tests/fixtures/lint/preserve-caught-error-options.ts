// rules: preserve-caught-error [{ "requireCatchParameter": true, "errorClassNames": ["Failure", "Broken"] }]
import { Failure } from "./failure";
declare const kinds: any;
try {
	print(1);
} catch {
	throw new Error("no name");
}
try {
	print(1);
} catch {
	throw new Failure("no name");
}
try {
	print(1);
} catch {
	throw new Other("no name");
}
try {
	print(1);
} catch (e) {
	if (e) throw new Failure("missing");
	if (e) throw new kinds.Broken("missing");
	if (e) throw kinds?.Broken("missing");
	if (e) throw new kinds["Broken"]("missing");
	if (e) throw new Failure("right", { cause: e });
	if (e) throw new Failure({ cause: e });
	if (e) throw new Failure("wrong", { cause: 1 });
	throw new Failure("missing", {});
}
export {};
