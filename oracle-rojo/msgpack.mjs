/** Reads one MessagePack value. Maps become objects, or a `Map` with `{ maps: true }`. */
export function decode(bytes, { maps = false } = {}) {
	const b = Buffer.from(bytes.buffer ?? bytes, bytes.byteOffset ?? 0, bytes.byteLength);
	let at = 0;
	const number = (how, size) => ((at += size), b[how](at - size));
	const text = n => b.toString("utf8", at, (at += n));
	const raw = n => b.subarray(at, (at += n));
	const list = n => Array.from({ length: n }, value);
	const map = n => {
		const pairs = Array.from({ length: n }, () => [value(), value()]);
		return maps ? new Map(pairs) : Object.fromEntries(pairs);
	};
	const small = v => (v <= Number.MAX_SAFE_INTEGER && v >= Number.MIN_SAFE_INTEGER ? Number(v) : v);
	function value() {
		const k = b[at++];
		if (k < 0x80) return k;
		if (k < 0x90) return map(k & 15);
		if (k < 0xa0) return list(k & 15);
		if (k < 0xc0) return text(k & 31);
		if (k >= 0xe0) return k - 256;
		switch (k) {
			case 0xc0: return null;
			case 0xc2: return false;
			case 0xc3: return true;
			case 0xc4: return raw(number("readUInt8", 1));
			case 0xc5: return raw(number("readUInt16BE", 2));
			case 0xc6: return raw(number("readUInt32BE", 4));
			case 0xca: return number("readFloatBE", 4);
			case 0xcb: return number("readDoubleBE", 8);
			case 0xcc: return number("readUInt8", 1);
			case 0xcd: return number("readUInt16BE", 2);
			case 0xce: return number("readUInt32BE", 4);
			case 0xcf: return small(number("readBigUInt64BE", 8));
			case 0xd0: return number("readInt8", 1);
			case 0xd1: return number("readInt16BE", 2);
			case 0xd2: return number("readInt32BE", 4);
			case 0xd3: return small(number("readBigInt64BE", 8));
			case 0xd9: return text(number("readUInt8", 1));
			case 0xda: return text(number("readUInt16BE", 2));
			case 0xdb: return text(number("readUInt32BE", 4));
			case 0xdc: return list(number("readUInt16BE", 2));
			case 0xdd: return list(number("readUInt32BE", 4));
			case 0xde: return map(number("readUInt16BE", 2));
			case 0xdf: return map(number("readUInt32BE", 4));
		}
		throw new Error(`no MessagePack at ${at - 1}: ${k.toString(16)}`);
	}
	const whole = value();
	if (at !== b.length) throw new Error(`${b.length - at} bytes after the value`);
	return whole;
}
