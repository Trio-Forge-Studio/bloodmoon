interface Node<K, V> {
	key: K;
	value: V;
	prev?: Node<K, V>;
	next?: Node<K, V>;
}

/** Keeps the `capacity` most recently used entries. */
export class LruCache<K, V> {
	private readonly nodes = new Map<K, Node<K, V>>();
	private head?: Node<K, V>;
	private tail?: Node<K, V>;

	constructor(private readonly capacity: number) {
		assert(capacity > 0, "capacity must be positive");
	}

	get(key: K): V | undefined {
		const node = this.nodes.get(key);
		if (!node) return undefined;
		this.moveToFront(node);
		return node.value;
	}

	set(key: K, value: V) {
		const existing = this.nodes.get(key);
		if (existing) {
			existing.value = value;
			this.moveToFront(existing);
			return;
		}
		const node: Node<K, V> = { key, value };
		this.nodes.set(key, node);
		this.pushFront(node);
		if (this.nodes.size() > this.capacity && this.tail) this.delete(this.tail.key);
	}

	getOrCreate(key: K, create: (key: K) => V): V {
		const found = this.get(key);
		if (found !== undefined) return found;
		const value = create(key);
		this.set(key, value);
		return value;
	}

	delete(key: K): boolean {
		const node = this.nodes.get(key);
		if (!node) return false;
		this.unlink(node);
		this.nodes.delete(key);
		return true;
	}

	size() {
		return this.nodes.size();
	}

	private pushFront(node: Node<K, V>) {
		node.prev = undefined;
		node.next = this.head;
		if (this.head) this.head.prev = node;
		this.head = node;
		if (!this.tail) this.tail = node;
	}

	private unlink(node: Node<K, V>) {
		if (node.prev) node.prev.next = node.next;
		else this.head = node.next;
		if (node.next) node.next.prev = node.prev;
		else this.tail = node.prev;
		node.prev = undefined;
		node.next = undefined;
	}

	private moveToFront(node: Node<K, V>) {
		if (this.head === node) return;
		this.unlink(node);
		this.pushFront(node);
	}
}
