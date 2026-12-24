export function calls() {
	task.wait();
	task.wait(1);
	const elapsed = task.wait(0.5);
	task.delay(1, () => {});
	task.spawn(() => {});
	task.wait();
	task.delay(1, () => {});
	task.spawn(() => {});
	const holder = { wait: () => 1, delay: () => 2, spawn: () => 3 };
	holder.wait();
	holder.delay();
	holder.spawn();
	(task.wait)();
	task.wait?.();
	return elapsed;
}

export function shadowed(wait: () => void) {
	task.wait();
}

function spawn(callback: () => void) {
	callback();
}
