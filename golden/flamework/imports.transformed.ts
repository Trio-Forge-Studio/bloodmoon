// The file already imports what the transformer needs.
import {} from "@rbxts/t";
import { t } from "@rbxts/t";
import { Flamework } from "@flamework/core";
interface Item {
    name: string;
}
export const own = t.string;
export const made = Flamework.createGuard<Item>(t["interface"]({
    "name": t["string"]
}) as never);
