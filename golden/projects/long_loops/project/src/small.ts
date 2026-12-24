for (let i = 0; i < 3; i++) print(i);
for (let i = 3; i > 0; i -= 2) {
	if (i === 1) continue;
	task.defer(() => print(i));
}
