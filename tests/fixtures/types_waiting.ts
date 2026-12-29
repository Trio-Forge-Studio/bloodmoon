// Members read through types that wait for a type parameter.

type Shown = Instance<Button>;
type Instance<T extends { Events: {} }> = T["Events"];
type Button = Events<{ clicked: number }>;
type Events<T> = { Events: T };
export const clicked = (shown: Shown) => shown.clicked + 1;

type Subscribe = { type: "subscribe"; id: number };
type Update = { type: "update"; id: number; value: unknown };
type Unsigned<T extends Subscribe | Update> = Omit<T, "id">;

export function sign<T extends Subscribe | Update>(packet: Unsigned<T>, id: number): T {
	switch (packet.type) {
		case "subscribe":
			return { type: "subscribe", id } as T;
		case "update":
			return { type: "update", id, value: (<Unsigned<Update>>packet).value } as T;
		default:
			error("no such packet");
	}
}

interface Row {
	name: string;
	size: number;
	tags: string[];
}

export function label<T extends Row>(row: Omit<T, "tags">, change: Partial<T>) {
	const { name, ...rest } = row;
	const size = change.size ?? row.size;
	const all = { ...row };
	return `${name}: ${size + 1}, ${change.tags?.size() ?? 0} ${all.name.size()} ${rest !== undefined}`;
}

print(clicked({ clicked: 1 }));
print(sign<Update>({ type: "update", value: 3 }, 4).value, sign<Subscribe>({ type: "subscribe" }, 5).id);
print(label<Row>({ name: "a", size: 1 }, { size: 4, tags: ["x"] }));
