import type { Options } from "./a";
export function go<T extends Options>(value: T) {
    if (value) print(value);
}
go(0);
