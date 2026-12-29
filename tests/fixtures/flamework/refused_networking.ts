// What Flamework refuses of events and their middleware.
interface Hidden {
	readonly _flamework_key_obfuscation: "remotes";
}
declare const events: Hidden & { buy: () => void; sell: () => void };
declare const key: "buy" | "sell";
const middleware = { buy: [] };

/** @metadata macro {@link config intrinsic-middleware} */
declare function create(config: object, more?: { _flamework_macro_generic: [string, "guard"] }): void;

events[key]();
events[`buy`]();
print(events[key as "buy"]);
create({ middleware: middleware });
create({ middleware: { buy: [] } as object });
create({ middleware: ({ buy: [] }) });
create({ middleware: { buy: events[key] } });
