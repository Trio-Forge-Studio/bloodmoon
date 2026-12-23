// A rest parameter whose type is an indexed access into an array-valued record.
export class EventBus<Events extends { [name: string]: unknown[] }> {
	emit<K extends keyof Events>(name: K, ...args: Events[K]) {
		const copy = [...args];
		print(name, copy.size());
	}
}
