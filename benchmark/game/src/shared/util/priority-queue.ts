/** A binary heap: the item with the lowest priority comes out first. */
export class PriorityQueue<T extends defined> {
	private readonly heap: Array<{ item: T; priority: number }> = [];

	push(item: T, priority: number) {
		this.heap.push({ item, priority });
		this.up(this.heap.size() - 1);
	}

	pop(): T | undefined {
		const size = this.heap.size();
		if (size === 0) return undefined;
		const top = this.heap[0];
		const tail = this.heap.pop()!;
		if (size > 1) {
			this.heap[0] = tail;
			this.down(0);
		}
		return top.item;
	}

	peekPriority(): number | undefined {
		return this.heap[0]?.priority;
	}

	size() {
		return this.heap.size();
	}

	isEmpty() {
		return this.heap.isEmpty();
	}

	private up(index: number) {
		while (index > 0) {
			const parent = math.floor((index - 1) / 2);
			if (this.heap[parent].priority <= this.heap[index].priority) break;
			this.swap(parent, index);
			index = parent;
		}
	}

	private down(index: number) {
		const size = this.heap.size();
		while (true) {
			const left = index * 2 + 1;
			const right = left + 1;
			let smallest = index;
			if (left < size && this.heap[left].priority < this.heap[smallest].priority) smallest = left;
			if (right < size && this.heap[right].priority < this.heap[smallest].priority) smallest = right;
			if (smallest === index) return;
			this.swap(smallest, index);
			index = smallest;
		}
	}

	private swap(a: number, b: number) {
		const held = this.heap[a];
		this.heap[a] = this.heap[b];
		this.heap[b] = held;
	}
}
