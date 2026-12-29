// A serializer of another file: an error names the line that writes, and not one over there.
import { shared } from "./serializer";

const out = buffer.create(8);
assert(shared.write(out, 0, { n: 5 }) === 2 && shared.size({ n: 5 }) === 2);
const [after, value] = shared.read(out, 0);
assert(after === 2 && value.n === 5);
assert(shared.fromBuffer(shared.toBuffer({ n: 6 })).n === 6);

function namesLine(line: number, run: () => void) {
	const [isFine, message] = pcall(run);
	const whole = `:${line}: n: 70000 does not fit in u16`;
	assert(!isFine && tostring(message).sub(-whole.size()) === whole, `${message}, and not ${whole}`);
}
namesLine(debug.info(1, "l")[0] + 2, () => {
	for (const i of $range(0, 3)) {
		shared.write(out, i, { n: 70000 });
	}
});
namesLine(debug.info(1, "l")[0] + 1, () => {
	return shared.write(out, 0, { n: 70000 });
});
namesLine(debug.info(1, "l")[0] + 1, () => {
	shared.toBuffer({ n: 70000 });
});
