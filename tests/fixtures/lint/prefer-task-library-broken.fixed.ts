// rules: roblox-ts/prefer-task-library
// fixes differ: the plugin's go by the name, also where `task` is another
export function own() {
	const task = { name: "a" };
	task.spawn(() => {});
	return task;
}
