export function calls() {
	wait();
	wait(1);
	const elapsed = wait(0.5);
	delay(1, () => {});
	spawn(() => {});
	task.wait();
	task.delay(1, () => {});
	task.spawn(() => {});
	const holder = { wait: () => 1, delay: () => 2, spawn: () => 3 };
	holder.wait();
	holder.delay();
	holder.spawn();
	(wait)();
	wait?.();
	return elapsed;
}

export function shadowed(wait: () => void) {
	wait();
}

function spawn(callback: () => void) {
	callback();
}
