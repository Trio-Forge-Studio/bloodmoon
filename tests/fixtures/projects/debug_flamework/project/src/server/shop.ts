// The two transformers in one file.
import { OnStart, Service } from "@flamework/core";
import { $assert, $dbg, $file, $git, $nameof, $package, $print, $warn } from "rbxts-transform-debug";
import { guard, id } from "../shared/macros";

export interface Order {
	name: string;
	count?: number;
}

// Before the class.
@Service({ order: 1 })
export class Shop implements OnStart {
	private readonly names = new Array<string>();

	// Before a method.
	public onStart() {
		$print("started", $nameof<Shop>());
		const first = id<Order>();
		$dbg(first);
		this.names.push($dbg(first), $dbg(this.names.size() + 1 > 2 ? "a" : "b", v => { print(v); }));
	}

	public sell(order: unknown) {
		$assert(guardOrder(order), "no order");
		print(order.name, $file.lineNumber); // The line of the source.
	}
}

const guardOrder = guard<Order>(); $print($package.author);
const checked = [id<Shop>(), $dbg($package.version)];
$warn(checked, $git("Branch"));
// The last line.
