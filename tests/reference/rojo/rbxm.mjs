// The chunks of a binary model or place, for the scripts that compare: unpacked, and packed without compression.
import zlib from "node:zlib";

const MAGIC = Buffer.from("<roblox!\x89\xff\r\n\x1a\n\0\0", "latin1");
const ZSTD = 0xfd2fb528;

function lz4(from, length) {
	const to = Buffer.alloc(length);
	let at = 0;
	let end = 0;
	const more = n => {
		if (n < 15) return n;
		for (let b = 255; b === 255; n += b) b = from[at++];
		return n;
	};
	while (at < from.length) {
		const token = from[at++];
		const literals = more(token >> 4);
		from.copy(to, end, at, at + literals);
		at += literals;
		end += literals;
		if (at >= from.length) break;
		const offset = from.readUInt16LE(at);
		at += 2;
		for (let n = more(token & 15) + 4; n > 0; n--, end++) to[end] = to[end - offset];
	}
	if (end !== length) throw new Error(`LZ4 gave ${end} bytes, not ${length}`);
	return to;
}

/** The chunks of a file, each `{ name, data }`, and what its header counts. */
export function unpack(file) {
	if (!file.subarray(0, 16).equals(MAGIC)) throw new Error("no binary model");
	const chunks = [];
	for (let at = 32; at < file.length; ) {
		const name = file.toString("latin1", at, at + 4);
		const packed = file.readUInt32LE(at + 4);
		const length = file.readUInt32LE(at + 8);
		at += 16;
		const bytes = file.subarray(at, at + (packed || length));
		at += bytes.length;
		const data = packed === 0 ? bytes : bytes.readUInt32LE(0) === ZSTD ? zlib.zstdDecompressSync(bytes) : lz4(bytes, length);
		chunks.push({ name, data });
	}
	return { classes: file.readUInt32LE(16), instances: file.readUInt32LE(20), chunks };
}

export function pack({ classes, instances, chunks }) {
	const u32 = (...all) => Buffer.from(Uint32Array.from(all).buffer);
	const parts = [MAGIC, u32(classes, instances, 0, 0)];
	for (const { name, data } of chunks) parts.push(Buffer.from(name, "latin1"), u32(0, data.length, 0), data);
	return Buffer.concat(parts);
}

/** Reads `n` numbers that stand in lanes, each as what it is more than the one before. */
export function referents(data, at, n) {
	const all = [];
	for (let i = 0, last = 0; i < n; i++) {
		const x = ((data[at + i] << 24) | (data[at + n + i] << 16) | (data[at + 2 * n + i] << 8) | data[at + 3 * n + i]) >>> 0;
		last = (last + ((x >>> 1) ^ -(x & 1))) | 0;
		all.push(last);
	}
	return all;
}

export function lanes(all) {
	const n = all.length;
	const data = Buffer.alloc(4 * n);
	let last = 0;
	all.forEach((value, i) => {
		const delta = (value - last) | 0;
		const x = ((delta << 1) ^ (delta >> 31)) >>> 0;
		for (let k = 0; k < 4; k++) data[k * n + i] = x >>> (24 - 8 * k);
		last = value;
	});
	return data;
}

const text = said => {
	const bytes = Buffer.from(said);
	const length = Buffer.alloc(4);
	length.writeUInt32LE(bytes.length);
	return Buffer.concat([length, bytes]);
};

/** The class, and the name of its property, that a chunk is for. */
export function title({ name, data }, classes) {
	const id = data.length >= 8 ? data.readUInt32LE(0) : 0;
	const said = () => data.toString("latin1", 8, 8 + data.readUInt32LE(4));
	if (name === "INST") {
		classes.set(id, said());
		return `INST ${said()}`;
	}
	return name === "PROP" ? `PROP ${classes.get(id)}.${said()}` : name.replace("\0", "");
}

/** The same file with all its instances in one new `Folder` called `called`: Rojo takes a model with one root only. */
export function wrapped(file, called) {
	const all = unpack(file);
	const used = [];
	let type = 0;
	for (const { name, data } of all.chunks) {
		if (name !== "INST") continue;
		type = Math.max(type, data.readUInt32LE(0) + 1);
		const at = 8 + data.readUInt32LE(4) + 1;
		for (const id of referents(data, at + 4, data.readUInt32LE(at))) used.push(id);
	}
	const id = used.reduce((x, y) => Math.max(x, y), -1) + 1;
	const u32 = n => Buffer.from(Uint32Array.of(n).buffer);
	const chunks = [];
	for (const chunk of all.chunks) {
		if (chunk.name === "PRNT") {
			const n = chunk.data.readUInt32LE(1);
			const children = referents(chunk.data, 5, n);
			const parents = referents(chunk.data, 5 + 4 * n, n).map(parent => (parent === -1 ? id : parent));
			chunks.push(
				{ name: "INST", data: Buffer.concat([u32(type), text("Folder"), Buffer.from([0]), u32(1), lanes([id])]) },
				{ name: "PROP", data: Buffer.concat([u32(type), text("Name"), Buffer.from([1]), text(called)]) },
				{ name: "PRNT", data: Buffer.concat([Buffer.from([0]), u32(n + 1), lanes([...children, id]), lanes([...parents, -1])]) },
			);
		} else chunks.push(chunk);
	}
	return pack({ classes: all.classes + 1, instances: all.instances + 1, chunks });
}

/** The first difference between two unpacked files, or nothing. Ours may lack the properties that `mayLack` says yes to. */
export function difference(rojos, ours, mayLack = () => false) {
	const list = file => {
		const classes = new Map();
		return new Map(file.chunks.map(chunk => [title(chunk, classes), chunk.data]));
	};
	const [theirs, mine] = [list(rojos), list(ours)];
	const missing = [...theirs.keys()].filter(name => !mine.has(name) && !mayLack(name));
	const extra = [...mine.keys()].filter(name => !theirs.has(name));
	if (missing.length + extra.length > 0) return `missing: ${missing.join(", ") || "none"}; too many: ${extra.join(", ") || "none"}`;
	for (const name of theirs.keys()) if (!mine.has(name)) theirs.delete(name);
	for (const [name, data] of theirs) {
		const other = mine.get(name);
		if (data.equals(other)) continue;
		let i = 0;
		while (i < data.length && data[i] === other[i]) i++;
		const near = bytes => bytes.subarray(Math.max(0, i - 8), i + 24).toString("hex");
		return `${name}, byte ${i} of ${data.length} and ${other.length}:\n    Rojo ${near(data)}\n    ours ${near(other)}`;
	}
	const [x, y] = [[...theirs.keys()], [...mine.keys()]];
	const i = x.findIndex((name, i) => name !== y[i]);
	if (i >= 0) return `chunk ${i} is ${x[i]} for Rojo and ${y[i]} for us`;
	if (rojos.classes !== ours.classes || rojos.instances !== ours.instances) return "the counts in the header";
}
