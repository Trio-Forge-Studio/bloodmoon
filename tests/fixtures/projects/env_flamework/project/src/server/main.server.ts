import { $file, $print } from "rbxts-transform-debug";
import { $env, $NODE_ENV } from "rbxts-transform-env";
import { here, id } from "../shared/macros";
import type { Order } from "./shop";

here();
if ($NODE_ENV === "development") $print($file.filePath);
if ($env.boolean("FLAG")) {
	print(id<Order>());
} else {
	print(id<Order[]>());
}
// The end.
