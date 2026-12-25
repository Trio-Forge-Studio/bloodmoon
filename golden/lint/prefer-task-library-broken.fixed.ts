// rules: roblox-ts/prefer-task-library
// fixes differ: the plugin's go by the name, also of a function of the file's own, or where `task` is another
export function shadowed(wait: () => void) {
	task.wait();
}

function delay(callback: () => void) {
	callback();
}

export function own() {
	task.delay(() => {});
	const task = { name: "a" };
	task.spawn(() => {});
	return task;
}
