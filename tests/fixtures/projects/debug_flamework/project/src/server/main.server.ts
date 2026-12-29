import { $file, $print } from "rbxts-transform-debug";
import { here, id } from "../shared/macros";
import type { Order } from "./shop";

here();
$print($file.filePath);
print(id<Order>());
// The end.
