// The functions of Luau's libraries before an argument that needs statements of its own.
// `buffer` is an interface as well, so roblox-ts takes it for any table.
declare const at: { index?: number; text?: string; list?: number[]; when: boolean };
declare function next(): number;
let count = 0;

export function buffers(b: buffer) {
	buffer.writeu16(b, 0, at.index ?? 65535);
	buffer.writeu8(b, count, count++);
	buffer["writei8"](b, 0, at.index ?? 1);
	buffer.fill(b, next(), at.index ?? 1, count++);
	const write = buffer.writeu32;
	write(b, 0, at.index ?? 2);
	const read = at.when ? buffer.readu8(b, at.index ?? 3) : buffer.len(b);
	return [read, buffer.tostring(at.when ? b : buffer.create(at.index ?? 4)), buffer.create(count++)];
}

export function bufferValues() {
	const both = [buffer.create, count++, buffer.len, (count += 1)] as const;
	const given = { make: buffer.create, more: at.index ?? 1, len: buffer.len };
	return [both, given];
}

export function others(b: number) {
	math.max(b, at.index ?? 1);
	math.random(b, at.index ?? 1);
	string.rep(at.text ?? "a", at.index ?? 1);
	table.clone(at.list ?? []);
	bit32.band(b, at.index ?? 1);
	utf8.char(b, at.index ?? 1);
	task.wait(at.index ?? 1);
	os.date(at.text ?? "*t", at.index ?? 1);
	debug.profilebegin(at.text ?? "a");
	coroutine.wrap(at.when ? next : () => count++);
	return [math.abs, count++, task.wait, (count += 1)];
}
