// rules: @typescript-eslint/dot-notation [{ "allowProtectedClassPropertyAccess": true }]
// fixes differ: TypeScript lets only brackets read what is private or protected.
class K {
	private secret = 1;
	protected near = 2;
	public open = 3;
	private static hidden = 5;
	private go() {}
	private static readonly far = 6;
	constructor(private given: number) {}
	m(o: K) { this["secret"]; this["near"]; this["open"]; this["go"](); K["hidden"]; K["far"]; this["given"]; o["secret"]; }
}
declare const k: K;
declare const maybe: K | undefined;
declare const union: K | { secret: number };
k["secret"];
k["near"];
k["open"];
k["go"]();
k["given"];
K["hidden"];
maybe?.["secret"];
maybe!["secret"];
union["secret"];
class L extends K { n() { this["secret"]; this["near"]; super["m"](this); return [(o: K) => o["near"], (o: L) => o["near"]]; } }
function f<T extends K>(t: T) { t["secret"]; t["open"]; }
