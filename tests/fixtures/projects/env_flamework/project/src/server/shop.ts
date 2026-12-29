// The three transformers in one file.
import { OnStart, Service } from "@flamework/core";
import { $dbg, $nameof, $package, $print } from "rbxts-transform-debug";
import { $env, $NODE_ENV } from "rbxts-transform-env";
import { guard, id } from "../shared/macros";

export interface Order {
	name: string;
	token?: string;
}

// Before the class.
@Service({ order: $env.number("PORT", 1) })
export class Shop implements OnStart {
	private token = $env.string("TOKEN", "none");
	private readonly stage = $NODE_ENV;

	public onStart() {
		$print("started", $NODE_ENV, $env.string("TOKEN"));
		if ($env.boolean("MISSING")) {
			$print("never");
			print(id<Shop>());
		}
		// Kept.
		const port = $env.number("PORT") ?? 1;
		if ($package.private) print($nameof<Shop>());
		if ($package.beta) print("beta");
		else if (this.token === "" && port > $env.number("PORT", 2)) print(id<Order>());
		$dbg(port);
		$dbg($env.string("TOKEN") !== undefined);
	}

	public sell(order: unknown) {
		if (guardOrder(order)) print(order.name, $dbg($env.string("TOKEN", "none").size()), this.stage);
	}
}

const guardOrder = guard<Order>();
if (guardOrder({ name: $env.string("TOKEN") }) && $NODE_ENV !== "production") $print($package.author, $env.string("TOKEN") ?? "a");
print($dbg($env.string("TOKEN") ?? "b"));
// The last line.
