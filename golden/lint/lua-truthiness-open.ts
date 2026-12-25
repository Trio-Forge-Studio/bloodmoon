// rules: roblox-ts/lua-truthiness
export function mixed<T extends Instance, S extends string, U, W extends string | Instance>(
	part: T | undefined,
	text: S | undefined,
	open: U | undefined,
	wide: W | undefined,
	both: T & { extra: number },
	brand: S & { extra: number },
	list: Array<T>,
	map: Map<string, S>,
) {
	if (part) {
	}
	if (text) {
	}
	if (open) {
	}
	if (wide) {
	}
	if (both) {
	}
	if (brand) {
	}
	if (list[0]) {
	}
	if (map.get("a")) {
	}
	if (!part || !text) {
	}
}

export function keys<T extends object, K extends keyof T, V extends { a: Instance; b: boolean }, L extends keyof V>(
	obj: T,
	key: K,
	value: V,
	other: L,
) {
	if (key) {
	}
	if (obj[key]) {
	}
	if (value[other]) {
	}
	if (value.a) {
	}
}
